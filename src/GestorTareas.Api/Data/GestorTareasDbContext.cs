using Microsoft.EntityFrameworkCore;
using Task = GestorTareas.Api.Models.Task;

namespace GestorTareas.Api.Data;

public class GestorTareasDbContext : DbContext
{
    public GestorTareasDbContext(DbContextOptions<GestorTareasDbContext> options)
        : base(options)
    {
    }

    public DbSet<Task> Tasks => Set<Task>();
}
