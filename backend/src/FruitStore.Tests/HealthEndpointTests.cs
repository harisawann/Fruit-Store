using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using Xunit;

namespace FruitStore.Tests;

public class HealthEndpointTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public HealthEndpointTests(WebApplicationFactory<Program> factory)
    {
        // Point the API at a port nothing listens on, so the failure path is tested deterministically.
        _factory = factory.WithWebHostBuilder(builder =>
            builder.ConfigureAppConfiguration((_, config) =>
                config.AddInMemoryCollection(new Dictionary<string, string?>
                {
                    ["ConnectionStrings:FruitStoreDb"] =
                        "Server=127.0.0.1,1;Database=FruitStoreDB;Integrated Security=True;Connect Timeout=1;Encrypt=False"
                })));
    }

    [Fact]
    public async Task Health_returns_503_and_leaks_no_details_when_database_is_unreachable()
    {
        var client = _factory.CreateClient();

        var response = await client.GetAsync("/api/v1/health");
        var json = await response.Content.ReadAsStringAsync();

        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
        using var document = JsonDocument.Parse(json);
        Assert.Equal("degraded", document.RootElement.GetProperty("status").GetString());
        Assert.Equal("unreachable", document.RootElement.GetProperty("database").GetString());
        Assert.DoesNotContain("Exception", json);
        Assert.DoesNotContain("127.0.0.1", json);
    }
}