using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjectManagementBack.DTOs;
using ProjectManagementBack.Extensions;
using ProjectManagementBack.Services;

namespace ProjectManagementBack.Controllers;

[ApiController]
[Route("api/projects")]
[Authorize]
[Produces("application/json")]
public class ProjectsController(IProjectService projectService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<ProjectDto>), 200)]
    [ProducesResponseType(401)]
    public async Task<IActionResult> GetProjects()
    {
        if (!User.IsAccessToken())
            return Unauthorized(new
            {
                message = "You must select a workspace first. Use /api/auth/token."
            });

        var workspaceId = User.GetWorkspaceId();
        var projects = await projectService.GetByWorkspaceAsync(workspaceId);
        return Ok(projects);
    }

    [HttpPost]
    [ProducesResponseType(typeof(ProjectDto), 201)]
    [ProducesResponseType(400)]
    [ProducesResponseType(401)]
    [ProducesResponseType(403)]
    public async Task<IActionResult> CreateProject([FromBody] CreateProjectRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        if (!User.IsAccessToken())
            return Unauthorized(new
            {
                message = "You must select a workspace first. Use /api/auth/token."
            });

        var role = User.GetWorkspaceRole();

        if (role is "Reader")
            return StatusCode(403, new
            {
                message = "Access denied. The Reader role cannot create projects.",
                role
            });

        var workspaceId = User.GetWorkspaceId();
        var project = await projectService.CreateAsync(workspaceId, request);

        return CreatedAtAction(nameof(GetProjects), new { id = project.Id }, project);
    }
}