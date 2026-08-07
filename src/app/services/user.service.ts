import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { CmsUser, GetUsersResult } from '../models/cms-user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);

  /** `GET …/CMSDemo/User/Get_Users` */
  getUsers(): Observable<CmsUser[]> {
    return this.http
      .get<unknown>(environment.cmsDemoGetUsersApiUrl, {
        headers: { Accept: 'application/json' }
      })
      .pipe(map(response => this.normalizeGetUsers(response).Users));
  }

  private normalizeGetUsers(response: unknown): GetUsersResult {
    const record = this.unwrapRecord(response) ?? {};
    const users = this.unwrapArray(record['Users'] ?? record['users']);

    return {
      Users: users
        .map(item => this.mapUser(item))
        .filter((item): item is CmsUser => item !== null)
    };
  }

  private mapUser(item: unknown): CmsUser | null {
    const record = this.asRecord(item);
    if (!record) {
      return null;
    }

    const userId = this.asNullableNumber(record['UserId'] ?? record['User_ID']);
    if (userId === null) {
      return null;
    }

    return {
      UserId: userId,
      UserName: this.asString(record['UserName']),
      Email: this.asString(record['Email']),
      DisplayName: this.asString(record['DisplayName']),
      FirstName: this.asString(record['FirstName']),
      LastName: this.asString(record['LastName']),
      UserAlias: this.asString(record['UserAlias']).trim(),
      City: this.asNullableString(record['City']),
      State: this.asNullableString(record['State']),
      Zip: this.asNullableString(record['Zip']),
      PhoneNum: this.asNullableString(record['PhoneNum']),
      UserType: this.asString(record['UserType']),
      IsActive: this.asBoolean(record['IsActive']),
      LastLoginAt: this.asNullableString(record['LastLoginAt'])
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
      return Math.trunc(value);
    }

    if (typeof value === 'string' && value.trim().length > 0) {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.trunc(parsed) : null;
    }

    return null;
  }

  private asBoolean(value: unknown): boolean {
    return value === true || value === 'true' || value === 1 || value === '1';
  }
}
