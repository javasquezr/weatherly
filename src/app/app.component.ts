import { Component, OnInit } from '@angular/core';
import { WeatherData, WeatherForecast } from './models/weather.model';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentWeather: WeatherData | null = null;
  forecast: WeatherForecast | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    // Opcional: Cargar clima de una ciudad por defecto
  }

  /**
   * Manejar selección de clima desde el buscador
   */
  onWeatherSelected(weatherData: WeatherData): void {
    this.currentWeather = weatherData;
    this.errorMessage = '';
    this.loadForecast(weatherData.name);
  }

  /**
   * Cargar pronóstico extendido
   */
  private loadForecast(cityName: string): void {
    this.isLoading = true;
    this.weatherService.getForecast(cityName).subscribe({
      next: (forecastData) => {
        this.forecast = forecastData;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Error al cargar el pronóstico';
        this.isLoading = false;
      }
    });
  }

  /**
   * Usar geolocalización
   */
  onUseLocation(): void {
    if (navigator.geolocation) {
      this.isLoading = true;
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          this.weatherService.getWeatherByCoordinates(lat, lon).subscribe({
            next: (weatherData) => {
              this.currentWeather = weatherData;
              this.errorMessage = '';
              this.weatherService.getForecastByCoordinates(lat, lon).subscribe({
                next: (forecastData) => {
                  this.forecast = forecastData;
                  this.isLoading = false;
                },
                error: (error) => {
                  this.errorMessage = error.message || 'Error al cargar el pronóstico';
                  this.isLoading = false;
                }
              });
            },
            error: (error) => {
              this.errorMessage = error.message || 'Error al obtener el clima';
              this.isLoading = false;
            }
          });
        },
        (error) => {
          this.errorMessage = 'No se pudo obtener tu ubicación';
          this.isLoading = false;
        }
      );
    } else {
      this.errorMessage = 'Geolocalización no está disponible';
    }
  }
}

