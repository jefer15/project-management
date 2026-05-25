import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { LoginRequest, LoginResponse, TokenRequest, TokenResponse, UserDto, WorkspaceDto, Role } from '../../models/auth/auth.models';

const KEYS = {
  TEMP_TOKEN: 'pm_temp_token',
  ACCESS_TOKEN: 'pm_access_token',
  ROLE: 'pm_role',
  WORKSPACE_ID: 'pm_workspace_id',
  WORKSPACE_NAME: 'pm_workspace_name',
  USER: 'pm_user',
  WORKSPACES: 'pm_workspaces',
} as const;

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${environment.uri}/auth`;
  private readonly _user = signal<UserDto | null>(null);
  private readonly _workspaces = signal<WorkspaceDto[]>([]);
  private readonly _tempToken = signal<string | null>(null);
  private readonly _accessToken = signal<string | null>(null);
  private readonly _role = signal<Role | null>(null);
  private readonly _workspaceId = signal<string | null>(null);
  private readonly _workspaceName = signal<string | null>(null);

  readonly user = this._user.asReadonly();
  readonly workspaces = this._workspaces.asReadonly();
  readonly role = this._role.asReadonly();
  readonly workspaceName = this._workspaceName.asReadonly();

  readonly canCreate = computed(() =>
    this._role() === 'Admin' || this._role() === 'Editor'
  );

  readonly isAuthenticated = computed(() => !!this._accessToken());

  readonly hasTempSession = computed(() =>
    !!this._tempToken() && !this._accessToken()
  );

  constructor() {
    this.restoreSession();
  }

  login(req: LoginRequest) {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, req)
      .pipe(
        tap(res => {
          this._user.set(res.user);
          this._workspaces.set(res.workspaces);
          this._tempToken.set(res.tempToken);

          localStorage.setItem(KEYS.TEMP_TOKEN, res.tempToken);
          localStorage.setItem(KEYS.USER, JSON.stringify(res.user));
          localStorage.setItem(KEYS.WORKSPACES, JSON.stringify(res.workspaces));
        })
      );
  }

  exchangeToken(workspaceId: string) {
    const body: TokenRequest = { workspaceId };
    return this.http
      .post<TokenResponse>(`${this.apiUrl}/token`, body)
      .pipe(
        tap(res => {
          this._accessToken.set(res.token);
          this._role.set(res.role);
          this._workspaceId.set(res.workspaceId);
          this._workspaceName.set(res.workspaceName);
          localStorage.setItem(KEYS.ACCESS_TOKEN, res.token);
          localStorage.setItem(KEYS.ROLE, res.role);
          localStorage.setItem(KEYS.WORKSPACE_ID, res.workspaceId);
          localStorage.setItem(KEYS.WORKSPACE_NAME, res.workspaceName);
        })
      );
  }

  getTempToken(): string | null { return this._tempToken() ?? localStorage.getItem(KEYS.TEMP_TOKEN); }
  getAccessToken(): string | null { return this._accessToken() ?? localStorage.getItem(KEYS.ACCESS_TOKEN); }

  logout(): void {
    this._user.set(null);
    this._workspaces.set([]);
    this._tempToken.set(null);
    this._accessToken.set(null);
    this._role.set(null);
    this._workspaceId.set(null);
    this._workspaceName.set(null);
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  private restoreSession(): void {
    const accessToken = localStorage.getItem(KEYS.ACCESS_TOKEN);
    const tempToken = localStorage.getItem(KEYS.TEMP_TOKEN);
    const role = localStorage.getItem(KEYS.ROLE) as Role | null;
    const wsId = localStorage.getItem(KEYS.WORKSPACE_ID);
    const wsName = localStorage.getItem(KEYS.WORKSPACE_NAME);
    const userStr = localStorage.getItem(KEYS.USER);
    const workspacesStr = localStorage.getItem(KEYS.WORKSPACES);

    if (accessToken) this._accessToken.set(accessToken);
    if (tempToken) this._tempToken.set(tempToken);
    if (role) this._role.set(role);
    if (wsId) this._workspaceId.set(wsId);
    if (wsName) this._workspaceName.set(wsName);
    if (userStr) this._user.set(JSON.parse(userStr));
    if (workspacesStr) this._workspaces.set(JSON.parse(workspacesStr));
  }
}
