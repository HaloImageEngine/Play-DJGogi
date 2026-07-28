import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  DjRequestRecord,
  GetDjRequestResult,
  InsertDjRequest,
  InsertDjRequestResult
} from '../models/dj-request.model';

@Injectable({ providedIn: 'root' })
export class DjRequestService {
  private readonly http = inject(HttpClient);

  /** `GET …/Get_DJRequest?djId={id}` */
  getDjRequestsByDjId(djId: number): Observable<DjRequestRecord[]> {
    if (!Number.isInteger(djId) || djId <= 0) {
      return of([]);
    }

    const params = new HttpParams().set('djId', String(djId));

    return this.http
      .get<unknown>(environment.bingoGetDjRequestApiUrl, {
        headers: { Accept: 'application/json' },
        params
      })
      .pipe(map(response => this.normalizeGetDjRequests(response).Requests));
  }

  /** `POST …/Insert_DJRequest` */
  insertDjRequest(request: InsertDjRequest): Observable<InsertDjRequestResult> {
    return this.http
      .post<unknown>(environment.bingoInsertDjRequestApiUrl, request, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        }
      })
      .pipe(map(response => this.normalizeInsertResult(response)));
  }

  private normalizeGetDjRequests(response: unknown): GetDjRequestResult {
    const record = this.unwrapRecord(response) ?? {};
    const requests = this.unwrapArray(record['Requests'] ?? record['requests']);

    return {
      Requests: requests
        .map(item => this.mapDjRequestRecord(item))
        .filter((item): item is DjRequestRecord => item !== null)
    };
  }

  private normalizeInsertResult(response: unknown): InsertDjRequestResult {
    const record = this.asRecord(response) ?? {};
    const nested = this.asRecord(record['value'] ?? record['Value'] ?? record['data'] ?? record['Data']);

    return {
      NewReq_ID: this.asNullableNumber(record['NewReq_ID'] ?? nested?.['NewReq_ID']),
      Message: this.asString(record['Message'] ?? nested?.['Message'], 'DJ request submitted.')
    };
  }

  private mapDjRequestRecord(item: unknown): DjRequestRecord | null {
    const record = this.asRecord(item);
    if (!record) {
      return null;
    }

    const reqId = this.asNullableNumber(record['Req_ID'] ?? record['ReqId']);
    const djId = this.asNullableNumber(record['DJ_ID'] ?? record['DjId']);
    const songId = this.asNullableNumber(record['Song_ID'] ?? record['SongId']);
    const tipAmount = this.asNullableNumber(record['Tip_Amount'] ?? record['TipAmount']);

    if (reqId === null || djId === null || songId === null || tipAmount === null) {
      return null;
    }

    return {
      Req_ID: reqId,
      DJ_ID: djId,
      Song_ID: songId,
      Song_Title: this.asString(record['Song_Title'] ?? record['SongTitle']),
      Song_Artist: this.asString(record['Song_Artist'] ?? record['SongArtist']),
      Event_Code: this.asString(record['Event_Code'] ?? record['EventCode']),
      Event_Type: this.asString(record['Event_Type'] ?? record['EventType']),
      Event_Date: this.asNullableString(record['Event_Date'] ?? record['EventDate']),
      Tip_Amount: tipAmount,
      Tip_Code: this.asString(record['Tip_Code'] ?? record['TipCode']),
      Tip_Type: this.asString(record['Tip_Type'] ?? record['TipType']),
      Bank_Type: this.asString(record['Bank_Type'] ?? record['BankType']),
      FromName: this.asString(record['FromName']),
      FromEmail: this.asString(record['FromEmail']),
      Comment: this.asNullableString(record['Comment']),
      DateTime: this.asString(record['DateTime'] ?? record['RequestDateTime'])
    };
  }

  private unwrapRecord(response: unknown): Record<string, unknown> | null {
    const record = this.asRecord(response);
    if (!record) {
      return null;
    }

    for (const key of ['value', 'Value', 'data', 'Data', 'result', 'Result', 'payload', 'Payload']) {
      const nested = this.asRecord(record[key]);
      if (nested) {
        return nested;
      }
    }

    return record;
  }

  private unwrapArray(response: unknown): unknown[] {
    return Array.isArray(response) ? response : [];
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    return value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  }

  private asString(value: unknown, fallback = ''): string {
    return typeof value === 'string' ? value : fallback;
  }

  private asNullableString(value: unknown): string | null {
    if (value === null) {
      return null;
    }
    return typeof value === 'string' && value.trim() ? value.trim() : null;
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
