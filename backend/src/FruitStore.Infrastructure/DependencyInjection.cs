using FruitStore.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace FruitStore.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        // The connection string is read lazily, when the DbContext is first created,
        // so it always reflects the final configuration (user-secrets, environment variables, tests).
        services.AddDbContext<AppDbContext>((serviceProvider, options) =>
        {
            var connectionString = serviceProvider.GetRequiredService<IConfiguration>().GetConnectionString("FruitStoreDb")
                ?? throw new InvalidOperationException(
                    "Connection string 'FruitStoreDb' is not configured. " +
                    "Set it with 'dotnet user-secrets' (development) or an environment variable (other environments).");

            options.UseSqlServer(connectionString, sql => sql.EnableRetryOnFailure(maxRetryCount: 3));
        });

        return services;
    }
}