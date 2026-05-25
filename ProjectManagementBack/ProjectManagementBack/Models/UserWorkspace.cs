namespace ProjectManagementBack.Models;
public class UserWorkspace
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public Guid WorkspaceId { get; set; }
    public Workspace Workspace { get; set; } = null!;

    /// <summary>Admin | Editor | Reader</summary>
    public string Role { get; set; } = string.Empty;
    public DateTime AssignedAt { get; set; } = DateTime.UtcNow;
}
