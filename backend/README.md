# Backend

ASP.NET Core modular monolith (.NET 10).

```
src/FruitStore.Domain          entities, enums, value objects, domain rules
src/FruitStore.Application     use cases, DTOs, validation (by module)
src/FruitStore.Infrastructure  EF Core, repositories, providers, storage, background jobs
src/FruitStore.API             controllers, middleware, filters, Program.cs
src/FruitStore.Tests           xUnit tests
```

Dependency direction: Domain <- Application <- Infrastructure <- API.

- Run:  `dotnet run --project src/FruitStore.API` (http://localhost:5080)
- Test: `dotnet test`
- Connection string: `dotnet user-secrets set "ConnectionStrings:FruitStoreDb" "<value>" --project src/FruitStore.API`
  (see the root `.env.example` for the format; never commit it)