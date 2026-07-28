import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Song } from '../models/song.model';

@Injectable({ providedIn: 'root' })
export class SongService {
  private readonly http = inject(HttpClient);

  /** `GET …/Bingo/Bingo/Get_All_Songs` — returns JSON or XML depending on the API's mood. */
  getSongs(): Observable<Song[]> {
    return this.http
      .get(environment.bingoSongsApiUrl, { responseType: 'text' })
      .pipe(map(response => this.parseSongsResponse(response)));
  }

  private parseSongsResponse(response: string): Song[] {
    const normalized = response.trim();

    if (normalized.length === 0) {
      return [];
    }

    if (normalized.startsWith('<')) {
      return this.parseSongsXml(normalized);
    }

    try {
      return this.normalizeSongs(JSON.parse(normalized));
    } catch {
      return [];
    }
  }

  private parseSongsXml(xml: string): Song[] {
    const parser = new DOMParser();
    const document = parser.parseFromString(xml, 'application/xml');

    if (document.querySelector('parsererror')) {
      return [];
    }

    return Array.from(document.getElementsByTagName('ModelSongsDisplay'))
      .map(node => this.mapSong(this.xmlNodeToRecord(node)))
      .filter((item): item is Song => item !== null);
  }

  private xmlNodeToRecord(node: Element): Record<string, unknown> {
    return Array.from(node.children).reduce<Record<string, unknown>>((record, child) => {
      const isNil = child.getAttributeNS('http://www.w3.org/2001/XMLSchema-instance', 'nil') === 'true';
      record[child.tagName] = isNil ? null : (child.textContent?.trim() ?? null);
      return record;
    }, {});
  }

  private normalizeSongs(response: unknown): Song[] {
    const candidates = ['value', 'Value', 'data', 'Data', 'items', 'Items', 'result', 'Result'];
    const record = this.asRecord(response);
    const listCandidate = record
      ? candidates.map(key => record[key]).find(value => Array.isArray(value))
      : undefined;
    const rawItems = Array.isArray(listCandidate)
      ? listCandidate
      : Array.isArray(response)
        ? response
        : [];

    return rawItems
      .map(item => this.mapSong(item))
      .filter((item): item is Song => item !== null)
      .sort((left, right) => (left.Title ?? '').localeCompare(right.Title ?? ''));
  }

  private mapSong(item: unknown): Song | null {
    const record = this.asRecord(item);

    if (!record) {
      return null;
    }

    return {
      song_id: this.asNullableNumber(record['song_id']),
      Title: this.asNullableString(record['Title']),
      Artist: this.asNullableString(record['Artist'])
    };
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    return value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  }

  private asNullableString(value: unknown): string | null {
    return typeof value === 'string' && value.trim().length > 0 ? value : null;
  }

  private asNullableNumber(value: unknown): number | null {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === 'string' && value.trim().length > 0) {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }
}
