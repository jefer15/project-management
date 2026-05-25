using System.ComponentModel.DataAnnotations;

namespace ProjectManagementBack.DTOs;

public record ProjectDto(
    Guid Id,
    Guid WorkspaceId,
    string Name,
    string? Description,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public record CreateProjectRequest(
    [Required][MaxLength(255)] string Name,
    [MaxLength(1000)] string? Description
);