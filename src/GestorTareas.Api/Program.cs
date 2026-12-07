using GestorTareas.Api.Data;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<GestorTareasDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("GestorTareas")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendDevelopment", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference(options =>
        options.WithOpenApiRoutePattern("/openapi/{documentName}.json"));
}

app.UseHttpsRedirection();

app.UseCors("FrontendDevelopment");

app.UseAuthorization();

app.MapControllers();

app.Run();
