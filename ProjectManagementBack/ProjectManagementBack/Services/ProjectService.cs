using Microsoft.EntityFrameworkCore;
using ProjectManagementBack.Data;
using ProjectManagementBack.DTOs;
using ProjectManagementBack.Models;

namespace ProjectManagementBack.Services;

public interface IProjectService
{
    Task<List<ProjectDto>> GetByWorkspaceAsync(Guid workspaceId);
    Task<ProjectDto> CreateAsync(Guid workspaceId, CreateProjectRequest request);
}

public class ProjectService(AppDbContext db) : IProjectService
{
    public async Task<List<ProjectDto>> GetByWorkspaceAsync(Guid workspaceId) =>
        await db.Projects
            .AsNoTracking()
            .Where(p => p.WorkspaceId == workspaceId)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new ProjectDto(
                p.Id, p.WorkspaceId, p.Name, p.Description, p.CreatedAt, p.UpdatedAt))
            .ToListAsync();

    public async Task<ProjectDto> CreateAsync(Guid workspaceId, CreateProjectRequest request)
    {
        var project = new Project
        {
            WorkspaceId = workspaceId,
            Name = request.Name.Trim(),
            Description = request.Description?.Trim()
        };

        db.Projects.Add(project);
        await db.SaveChangesAsync();

        return new ProjectDto(
            project.Id, project.WorkspaceId,
            project.Name, project.Description,
            project.CreatedAt, project.UpdatedAt);
    }
}