import { Injectable, signal } from '@angular/core';

/** Temporary hold for the active single-card id while the player visits login/register. */
@Injectable({ providedIn: 'root' })
export class SinglecardHoldService {
  private readonly storageKey = 'bingo_singlecard_hold_v1';
  private readonly cardIdSignal = signal<number | null>(this.readStored());

  readonly cardId = this.cardIdSignal.asReadonly();

  getHeldCardId(): number | null {
    return this.cardIdSignal();
  }

  holdCardId(cardId: number | null | undefined): void {
    if (cardId === null || cardId === undefined || !Number.isInteger(cardId) || cardId <= 0) {
      return;
    }

    this.cardIdSignal.set(cardId);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(this.storageKey, String(cardId));
    }
  }

  clear(): void {
    this.cardIdSignal.set(null);
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(this.storageKey);
    }
  }

  singlecardUrl(cardId: number | null = this.getHeldCardId()): string | null {
    return cardId !== null ? `/singlecard/${cardId}` : null;
  }

  private readStored(): number | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const raw = window.sessionStorage.getItem(this.storageKey);
    if (!raw) {
      return null;
    }

    const parsed = Number(raw);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }
}
