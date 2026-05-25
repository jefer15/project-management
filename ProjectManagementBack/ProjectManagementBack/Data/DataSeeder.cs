using Microsoft.EntityFrameworkCore;
using ProjectManagementBack.Models;

namespace ProjectManagementBack.Data;

public static class DataSeeder
{
    private static readonly Guid UserId1 = Guid.Parse("a1b2c3d4-e5f6-7890-abcd-ef1234567890");
    private static readonly Guid UserId2 = Guid.Parse("b2c3d4e5-f6a7-8901-bcde-f12345678901");
    private static readonly Guid UserId3 = Guid.Parse("c3d4e5f6-a7b8-9012-cdef-123456789012");
    private static readonly Guid UserId4 = Guid.Parse("d4e5f6a7-b8c9-0123-defa-234567890123");

    private static readonly Guid WsAlfaId = Guid.Parse("b2c3d4e5-f6a7-8901-bcde-f23456789012");
    private static readonly Guid WsBetaId = Guid.Parse("c3d4e5f6-a7b8-9012-cdef-234567890123");

    public static async Task SeedAsync(AppDbContext context)
    {
        if (await context.Users.AnyAsync()) return;

        var now = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);

        var user1 = new User
        {
            Id = UserId1,
            Email = "usuario@test.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin1234!", workFactor: 11),
            FullName = "Test User",
            CreatedAt = now,
            UpdatedAt = now,
        };

        var user2 = new User
        {
            Id = UserId2,
            Email = "editor@test.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Editor1234!", workFactor: 11),
            FullName = "Editor User",
            CreatedAt = now,
            UpdatedAt = now,
        };

        var user3 = new User
        {
            Id = UserId3,
            Email = "reader@test.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Reader1234!", workFactor: 11),
            FullName = "Reader User",
            CreatedAt = now,
            UpdatedAt = now,
        };

        var user4 = new User
        {
            Id = UserId4,
            Email = "admin2@test.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin2Pass!", workFactor: 11),
            FullName = "Admin2 User",
            CreatedAt = now,
            UpdatedAt = now,
        };

        var wsAlfa = new Workspace
        {
            Id = WsAlfaId,
            Name = "Workspace Alfa",
            Description = "Primary workspace — Admin/Editor roles",
            CreatedAt = now,
            UpdatedAt = now,
        };

        var wsBeta = new Workspace
        {
            Id = WsBetaId,
            Name = "Workspace Beta",
            Description = "Secondary workspace — Reader access",
            CreatedAt = now,
            UpdatedAt = now,
        };

        context.Users.AddRange(user1, user2, user3, user4);
        context.Workspaces.AddRange(wsAlfa, wsBeta);
        await context.SaveChangesAsync();

        context.UserWorkspaces.AddRange(
            new UserWorkspace { UserId = UserId1, WorkspaceId = WsAlfaId, Role = "Admin" },
            new UserWorkspace { UserId = UserId1, WorkspaceId = WsBetaId, Role = "Reader" },

            new UserWorkspace { UserId = UserId2, WorkspaceId = WsAlfaId, Role = "Editor" },
            new UserWorkspace { UserId = UserId2, WorkspaceId = WsBetaId, Role = "Reader" },

            new UserWorkspace { UserId = UserId3, WorkspaceId = WsAlfaId, Role = "Reader" },
            new UserWorkspace { UserId = UserId3, WorkspaceId = WsBetaId, Role = "Admin" },

            new UserWorkspace { UserId = UserId4, WorkspaceId = WsAlfaId, Role = "Admin" },
            new UserWorkspace { UserId = UserId4, WorkspaceId = WsBetaId, Role = "Editor" }
        );

        context.Projects.AddRange(
            new Project { WorkspaceId = WsAlfaId, Name = "Billing System", Description = "Electronic invoicing module" },
            new Project { WorkspaceId = WsAlfaId, Name = "Customer Portal", Description = "Web portal for customer management" },
            new Project { WorkspaceId = WsBetaId, Name = "Mobile App Beta", Description = "Application in beta testing phase" },
            new Project { WorkspaceId = WsBetaId, Name = "External API Integration", Description = "Integration with third-party services" }
        );

        await context.SaveChangesAsync();
    }
}