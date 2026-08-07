import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';

import { CmsUser } from '../../models/cms-user.model';
import { UserService } from '../../services/user.service';
import { TopBannerComponent } from '../../shared/top-banner/top-banner.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, TopBannerComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly users = signal<CmsUser[]>([]);
  readonly searchQuery = signal('');

  readonly filteredUsers = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const allUsers = this.users();

    if (!query) {
      return allUsers;
    }

    return allUsers.filter(user => this.matchesSearch(user, query));
  });

  constructor() {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.error.set(null);

    this.userService
      .getUsers()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError(err => {
          console.error('Load users failed', err);
          this.error.set('Unable to load users right now.');
          return of([] as CmsUser[]);
        }),
        finalize(() => this.loading.set(false))
      )
      .subscribe(users => {
        this.users.set([...users].sort((left, right) => right.UserId - left.UserId));
      });
  }

  formatLocation(user: CmsUser): string {
    const parts = [user.City, user.State, user.Zip].filter((part): part is string => !!part);
    return parts.length > 0 ? parts.join(', ') : '—';
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  private matchesSearch(user: CmsUser, query: string): boolean {
    const fields = [user.DisplayName, user.FirstName, user.LastName, user.UserAlias];

    return fields.some(field => field?.toLowerCase().includes(query));
  }
}
