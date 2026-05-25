using Microsoft.EntityFrameworkCore;
using ProjectManagementBack.Models;

namespace ProjectManagementBack.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Workspace> Workspaces => Set<Workspace>();
    public DbSet<UserWorkspace> UserWorkspaces => Set<UserWorkspace>();
    public DbSet<Project> Projects => Set<Project>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(e =>
        {
            e.HasKey(u => u.Id);
            e.Property(u => u.Id).HasDefaultValueSql("NEWSEQUENTIALID()");
            e.Property(u => u.Email).HasMaxLength(255).IsRequired();
            e.Property(u => u.FullName).HasMaxLength(255).IsRequired();
            e.Property(u => u.PasswordHash).HasMaxLength(255).IsRequired();
            e.Property(u => u.CreatedAt).HasDefaultValueSql("SYSUTCDATETIME()");
            e.Property(u => u.UpdatedAt).HasDefaultValueSql("SYSUTCDATETIME()");
            e.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<Workspace>(e =>
        {
            e.HasKey(w => w.Id);
            e.Property(w => w.Id).HasDefaultValueSql("NEWSEQUENTIALID()");
            e.Property(w => w.Name).HasMaxLength(255).IsRequired();
            e.Property(w => w.Description).HasColumnType("NVARCHAR(MAX)");
            e.Property(w => w.CreatedAt).HasDefaultValueSql("SYSUTCDATETIME()");
            e.Property(w => w.UpdatedAt).HasDefaultValueSql("SYSUTCDATETIME()");
        });

        modelBuilder.Entity<UserWorkspace>(e =>
        {
            e.HasKey(uw => new { uw.UserId, uw.WorkspaceId });
            e.Property(uw => uw.Role).HasMaxLength(20).IsRequired();
            e.Property(uw => uw.AssignedAt).HasDefaultValueSql("SYSUTCDATETIME()");

            e.HasOne(uw => uw.User)
             .WithMany(u => u.UserWorkspaces)
             .HasForeignKey(uw => uw.UserId)
             .OnDelete(DeleteBehavior.Cascade);

            e.HasOne(uw => uw.Workspace)
             .WithMany(w => w.UserWorkspaces)
             .HasForeignKey(uw => uw.WorkspaceId)
             .OnDelete(DeleteBehavior.NoAction);
        });

        modelBuilder.Entity<Project>(e =>
        {
            e.HasKey(p => p.Id);
            e.Property(p => p.Id).HasDefaultValueSql("NEWSEQUENTIALID()");
            e.Property(p => p.Name).HasMaxLength(255).IsRequired();
            e.Property(p => p.Description).HasColumnType("NVARCHAR(MAX)");
            e.Property(p => p.CreatedAt).HasDefaultValueSql("SYSUTCDATETIME()");
            e.Property(p => p.UpdatedAt).HasDefaultValueSql("SYSUTCDATETIME()");

            e.HasOne(p => p.Workspace)
             .WithMany(w => w.Projects)
             .HasForeignKey(p => p.WorkspaceId)
             .OnDelete(DeleteBehavior.Cascade);
        });
    }
}