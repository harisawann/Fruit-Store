using Microsoft.EntityFrameworkCore;

namespace FruitStore.Infrastructure.Persistence;

/// <summary>Application database context. Entities and schemas are added in Phase 3.</summary>
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
}