using Microsoft.EntityFrameworkCore;
using ProjectManagementBack.Data;
using ProjectManagementBack.DTOs;
using ProjectManagementBack.Models;

namespace ProjectManagementBack.Services;

public interface IAuthService
{
    Task<User?> ValidateCredentialsAsync(string email, string password);
    Task<List<WorkspaceInfoDto>> GetUserWorkspacesAsync(Guid userId);
    Task<UserWorkspace?> GetMembershipAsync(Guid userId, Guid workspaceId);
}

public class AuthService(AppDbContext db) : IAuthService
{
    public async Task<User?> ValidateCredentialsAsync(string email, string password)
    {
        var user = await db.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Email == email.ToLower().Trim());

        if (user is null) return null;

        return BCrypt.Net.BCrypt.Verify(password, user.PasswordHash) ? user : null;
    }

    public async Task<List<WorkspaceInfoDto>> GetUserWorkspacesAsync(Guid userId) =>
        await db.UserWorkspaces
            .AsNoTracking()
            .Where(uw => uw.UserId == userId)
            .Include(uw => uw.Workspace)
            .Select(uw => new WorkspaceInfoDto(
                uw.WorkspaceId,
                uw.Workspace.Name,
                uw.Workspace.Description,
                uw.Role
            ))
            .ToListAsync();

    public async Task<UserWorkspace?> GetMembershipAsync(Guid userId, Guid workspaceId) =>
        await db.UserWorkspaces
            .AsNoTracking()
            .FirstOrDefaultAsync(uw => uw.UserId == userId && uw.WorkspaceId == workspaceId);
}