using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjectManagementBack.DTOs;
using ProjectManagementBack.Extensions;
using ProjectManagementBack.Services;

namespace ProjectManagementBack.Controllers;

[ApiController]
[Route("api/auth")]
[Produces("application/json")]
public class AuthController(IAuthService authService, IJwtService jwtService) : ControllerBase
{
    [HttpPost("login")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(LoginResponse), 200)]
    [ProducesResponseType(401)]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var user = await authService.ValidateCredentialsAsync(request.Email, request.Password);
        if (user is null)
            return Unauthorized(new { message = "Invalid credentials." });

        var workspaces = await authService.GetUserWorkspacesAsync(user.Id);
        var tempToken = jwtService.GenerateTempToken(user.Id);

        return Ok(new LoginResponse(
            new UserDto(user.Id, user.Email, user.FullName),
            workspaces,
            tempToken
        ));
    }

    [HttpPost("token")]
    [Authorize]
    [ProducesResponseType(typeof(TokenResponse), 200)]
    [ProducesResponseType(401)]
    [ProducesResponseType(403)]
    public async Task<IActionResult> ExchangeToken([FromBody] TokenRequest request)
    {
        if (!User.IsTempToken())
            return Unauthorized(new { message = "Temp token from login is required." });

        var userId = User.GetUserId();
        var membership = await authService.GetMembershipAsync(userId, request.WorkspaceId);

        if (membership is null)
            return Forbid();

        var finalToken = jwtService.GenerateFinalToken(
            userId, request.WorkspaceId, membership.Role);

        return Ok(new TokenResponse(
            finalToken,
            membership.Role,
            membership.WorkspaceId,
            membership.Workspace?.Name ?? string.Empty
        ));
    }
}