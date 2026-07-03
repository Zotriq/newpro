namespace WeatherApi.Models;

public class CityWeather
{
    public int Id { get; set; }

    public string? CityName { get; set; }

    public int Temperature { get; set; }

    public int Humidity { get; set; }

    public double WindSpeed { get; set; }

    public int Pressure { get; set; }

    public string? GroundLevel { get; set; }
public string? SeaLevel { get; set; }

    public string? WeatherCondition { get; set; }

    public int TimeZoneValue { get; set; }

    public string? Icon { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}