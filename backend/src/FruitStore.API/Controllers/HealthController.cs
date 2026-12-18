using FruitStore.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;

namespace FruitStore.API.Controllers;

/// <summary>
/// Phase 1 connectivity check. Reports only coarse status; never exception details.
/// (Uses the DbContext directly as a Phase 1 shortcut; a proper health-check service replaces it in Phase 4.)
/// </summary>
[ApiController]
[Route("api/v1/health")]
public class HealthController(AppDbContext db, IWebHostEnvironment env) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken cancellationToken)
    {
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(TimeSpan.FromSeconds(5));

        bool databaseConnected;
        try
        {
            databaseConnected = await db.Database.CanConnectAsync(timeout.Token);
        }
        catch
        {
            databaseConnected = false;
        }

        var body = new
        {
            status = databaseConnected ? "healthy" : "degraded",
            environment = env.EnvironmentName,
            database = databaseConnected ? "connected" : "unreachable",
            timestampUtc = DateTime.UtcNow
        };

        return databaseConnected ? Ok(body) : StatusCode(StatusCodes.Status503ServiceUnavailable, body);
    }
}