# Questions

## Follow one click of your delete button from the browser to the database. Name every file it passes through, in order.

1. `app/page.tsx` — renders the comic cards and provides `onDeleted`.
2. `components/ComicsCard.tsx` — the Delete button calls `handleDelete()`, then `deleteComics(id)`.
3. `dataservices/dataservices.ts` — sends `DELETE` to `/api/comics/delete/{id}`.
4. `Program.cs` — starts the ASP.NET application, configures routing, CORS, DI, and database access.
5. `Controllers/ComicsController.cs` — `ComicsController.Delete()` handles the DELETE request.
6. `Services/IComicsServices.cs` — declares `DeleteAsync(id)`.
7. `Services/ComicsServices.cs` — loads the comic, then calls `DeleteAsync(comic)`.
8. `Repositories/IComicsRepository.cs` — declares the repository delete method.
9. `Repositories/ComicsRepository.cs` — calls `_db.Comics.Remove(comic)`, then `SaveChangesAsync()`.
10. `Data/AppDbContext.cs` — maps `Comics` to the Entity Framework `DbSet` and SQL Server database.
11. `Models/Comics.cs` — defines the entity removed from the `Comics` table.
12. `appsettings.json` — supplies the database connection string through `DefaultConnection`.

## Before you added CORS, Postman could reach your API but your site couldn't. Why?
1. Because postman is not a browser and does not enforce CORS. CORS is needed for different origins accessing the API.