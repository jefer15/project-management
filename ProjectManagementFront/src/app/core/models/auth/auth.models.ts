export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserDto {
  id: string;
  email: string;
  fullName: string;
}

export interface WorkspaceDto {
  workspaceId: string;
  name: string;
  description: string | null;
  role: Role;
}

export interface LoginResponse {
  user: UserDto;
  workspaces: WorkspaceDto[];
  tempToken: string;
}

export interface TokenRequest {
  workspaceId: string;
}

export interface TokenResponse {
  token: string;
  role: Role;
  workspaceId: string;
  workspaceName: string;
}

export type Role = 'Admin' | 'Editor' | 'Reader';
