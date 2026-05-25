namespace ProjectManagementBack.DTOs;

public record LoginRequest(string Email, string Password);
public record TokenRequest(Guid WorkspaceId);

public record UserDto(Guid Id, string Email, string FullName);

public record WorkspaceInfoDto(
    Guid WorkspaceId,
    string Name,
    string? Description,
    string Role
);

public record LoginResponse(
    UserDto User,
    List<WorkspaceInfoDto> Workspaces,
    string TempToken
);

public record TokenResponse(
    string Token,
    string Role,
    Guid WorkspaceId,
    string WorkspaceName
);