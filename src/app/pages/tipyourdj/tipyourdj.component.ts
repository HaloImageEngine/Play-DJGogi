import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { InsertDjRequest, InsertDjRequestResult, TipPaymentCode } from '../../models/dj-request.model';
import { Song } from '../../models/song.model';
import { DjRequestService } from '../../services/dj-request.service';
import { SongService } from '../../services/song.service';

const MIN_SONG_SEARCH_LENGTH = 4;

@Component({
  selector: 'app-tipyourdj',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipyourdj.component.html',
  styleUrl: './tipyourdj.component.scss'
})
export class TipYourDjComponent {
  private readonly songService = inject(SongService);
  private readonly djRequestService = inject(DjRequestService);
  private readonly destroyRef = inject(DestroyRef);

  readonly minSongSearchLength = MIN_SONG_SEARCH_LENGTH;
  /** When true, a blank tip amount is allowed (used by /tipyoudjopt). */
  readonly amountOptional: boolean = false;
  readonly songSearch = signal('');
  readonly filteredSongs = signal<Song[]>([]);
  readonly songsLoading = signal(false);
  readonly songsError = signal<string | null>(null);
  readonly songsLoaded = signal(false);

  private allSongs = signal<Song[]>([]);

  userName = '';
  userEmail = '';
  comment = '';
  selectedSongId: number | null = null;
  amountTipped: number | null = null;

  error = '';
  success = '';
  submitting = false;
  submittingMethod: 'zelle' | 'venmo' | null = null;

  onSongSearchInput(value: string): void {
    this.songSearch.set(value);
    this.selectedSongId = null;

    const query = value.trim();
    if (query.length < MIN_SONG_SEARCH_LENGTH) {
      this.filteredSongs.set([]);
      this.songsError.set(null);
      return;
    }

    if (!this.songsLoaded()) {
      this.loadSongs(query);
      return;
    }

    this.filteredSongs.set(this.filterSongs(this.allSongs(), query));
  }

  selectSong(song: Song): void {
    this.selectedSongId = song.song_id;
    this.songSearch.set(this.formatSongLabel(song));
    this.filteredSongs.set([]);
  }

  onPay(method: 'zelle' | 'venmo'): void {
    const name = this.userName.trim();
    const email = this.userEmail.trim();
    const songQuery = this.songSearch().trim();

    if (!name) {
      this.error = 'Enter your name.';
      return;
    }

    if (email && !this.isValidEmail(email)) {
      this.error = 'Enter a valid email address or leave it blank.';
      return;
    }

    if (this.selectedSongId === null && songQuery.length < MIN_SONG_SEARCH_LENGTH) {
      this.error = `Enter at least ${MIN_SONG_SEARCH_LENGTH} letters to search for a song.`;
      return;
    }

    if (this.selectedSongId === null && !songQuery) {
      this.error = 'Search for a song or type one in.';
      return;
    }

    if (this.amountOptional) {
      if (this.amountTipped !== null && this.amountTipped < 0) {
        this.error = 'Enter a tip amount of $0 or more, or leave it blank.';
        return;
      }
    } else if (!this.amountTipped || this.amountTipped <= 0) {
      this.error = 'Enter a tip amount greater than $0.';
      return;
    }

    this.error = '';
    this.success = '';
    this.submitting = true;
    this.submittingMethod = method;

    if (method === 'venmo') {
      this.openVenmoPayment();
    }

    if (method === 'zelle') {
      this.openZellePayment();
    }

    const paymentLabel = method === 'zelle' ? 'Zelle' : 'Venmo';
    const request = this.buildDjRequest(method, name, email, this.comment.trim() || null);

    this.djRequestService
      .insertDjRequest(request)
      .pipe(
        catchError(err => {
          console.error('DJ request insert failed', err);
          return of<InsertDjRequestResult | null>(null);
        }),
        finalize(() => {
          this.submitting = false;
          this.submittingMethod = null;
        })
      )
      .subscribe(result => {
        if (!result || result.NewReq_ID === null || result.NewReq_ID <= 0) {
          this.success = '';
          this.error =
            `Sorry, ${name} — your song request did not reach the DJ. ` +
            `Please tap ${paymentLabel} again, or tell the DJ in person.`;
          return;
        }

        const songLabel = this.selectedSongId !== null ? this.selectedSongLabel() : songQuery;
        const emailNote = email ? ` We will reach you at ${email}.` : '';
        this.error = '';
        const amountLabel = this.amountTipped ? `$${this.amountTipped.toFixed(2)} ` : '';
        this.success = `Thanks, ${name}! Your ${amountLabel}${paymentLabel} tip for "${songLabel}" was submitted.${emailNote}`;
      });
  }

  private openVenmoPayment(): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.open(environment.tipYourDjVenmoUrl, '_blank', 'noopener,noreferrer');
  }

  private openZellePayment(): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.open(environment.tipYourDjZelleUrl, '_blank', 'noopener,noreferrer');
  }

  private buildDjRequest(
    method: 'zelle' | 'venmo',
    name: string,
    email: string,
    comment: string | null
  ): InsertDjRequest {
    const selected = this.allSongs().find(item => item.song_id === this.selectedSongId);
    const songQuery = this.songSearch().trim();
    const manualSong = selected ? null : this.parseManualSong(songQuery);

    return {
      DJ_ID: environment.tipYourDjId,
      Song_ID: this.resolveSongId(selected?.song_id),
      Song_Title: selected?.Title ?? manualSong?.title ?? songQuery,
      Song_Artist: selected?.Artist ?? manualSong?.artist ?? '',
      Event_Code: environment.tipYourDjEventCode,
      Tip_Amount: this.resolveTipAmount(this.amountTipped),
      Tip_Code: this.tipCodeFor(method),
      FromName: name,
      FromEmail: email,
      Comment: comment,
      RequestDateTime: new Date().toISOString()
    };
  }

  private resolveSongId(songId: number | null | undefined): number {
    return typeof songId === 'number' && Number.isFinite(songId) && songId > 0 ? Math.trunc(songId) : 0;
  }

  private resolveTipAmount(amount: number | null): number {
    if (amount === null || !Number.isFinite(amount) || amount <= 0) {
      return 0;
    }

    return Math.round(amount * 100) / 100;
  }

  private tipCodeFor(method: 'zelle' | 'venmo'): TipPaymentCode {
    return method === 'venmo' ? 'VNM' : 'ZLL';
  }

  private parseManualSong(value: string): { title: string; artist: string } {
    const parts = value.split(/\s+[—–-]\s+/);
    if (parts.length >= 2) {
      return {
        title: parts[0]?.trim() ?? value,
        artist: parts.slice(1).join(' - ').trim()
      };
    }

    return { title: value, artist: '' };
  }

  private isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  private loadSongs(query: string): void {
    this.songsLoading.set(true);
    this.songsError.set(null);

    this.songService
      .getSongs()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError(err => {
          console.error('Song list load failed', err);
          this.songsError.set('Unable to load songs right now. You can still type a song manually.');
          return of<Song[]>([]);
        }),
        finalize(() => this.songsLoading.set(false))
      )
      .subscribe(songs => {
        this.allSongs.set(songs);
        this.songsLoaded.set(true);
        this.filteredSongs.set(this.filterSongs(songs, query));
      });
  }

  private filterSongs(songs: Song[], query: string): Song[] {
    const needle = query.toLowerCase();
    return songs.filter(
      song =>
        (song.Title?.toLowerCase().includes(needle) ?? false) ||
        (song.Artist?.toLowerCase().includes(needle) ?? false)
    );
  }

  private selectedSongLabel(): string {
    const song = this.allSongs().find(item => item.song_id === this.selectedSongId);
    if (!song) {
      return this.songSearch().trim();
    }
    return this.formatSongLabel(song);
  }

  private formatSongLabel(song: Song): string {
    return song.Artist ? `${song.Title} — ${song.Artist}` : `${song.Title ?? ''}`;
  }
}
