using Microsoft.EntityFrameworkCore;
using WeatherApi.Models;

namespace WeatherApi.Data;

public class WeatherDbContext : DbContext //db context represntes the database connection liek tells i have the tabkes etc  and knows where table exists etc and class extends it says here the db i connected to
{
    public WeatherDbContext(
        DbContextOptions<WeatherDbContext> options///have like connection info etc 
    ) : base(options)// passes to the dbcontext
    {
    }

    public DbSet<CityWeather> Cities { get; set; }//dbset collection tha represnet d=table
}