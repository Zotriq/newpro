using Microsoft.EntityFrameworkCore;
using WeatherApi.Data;
using WeatherApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Database
builder.Services.AddDbContext<WeatherDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    ));

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

app.UseCors("AllowReact");

app.UseHttpsRedirection();


// GET ALL CITIES
app.MapGet("/api/cities", async (WeatherDbContext db) =>
{
    return await db.Cities.ToListAsync();
});


// ADD CITY
app.MapPost("/api/cities", async (
    CityWeather city,
    WeatherDbContext db) =>
{
    city.CreatedAt = DateTime.Now;

    db.Cities.Add(city);

    await db.SaveChangesAsync();

    return Results.Ok(city);
});

app.Run();