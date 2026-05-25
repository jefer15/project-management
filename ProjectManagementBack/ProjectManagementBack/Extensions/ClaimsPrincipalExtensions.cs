using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace ProjectManagementBack.Extensions;

public static class ClaimsPrincipalExtensions
{
    public static Guid GetUserId(this ClaimsPrincipal user)
    {
        var value = user.FindFirstValue(JwtRegisteredClaimNames.Sub)
                 ?? user.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.Parse(value!);
    }

    public static Guid GetWorkspaceId(this ClaimsPrincipal user)
        => Guid.Parse(user.FindFirstValue("workspace_id")!);

    public static string GetWorkspaceRole(this ClaimsPrincipal user)
        => user.FindFirstValue("workspace_role") ?? string.Empty;

    public static string GetTokenType(this ClaimsPrincipal user)
        => user.FindFirstValue("token_type") ?? string.Empty;

    public static bool IsTempToken(this ClaimsPrincipal user)
        => user.GetTokenType() == "temp";

    public static bool IsAccessToken(this ClaimsPrincipal user)
        => user.GetTokenType() == "access";
}