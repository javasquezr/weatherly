import { Component, Input } from '@angular/core';
import { WeatherData } from '../../models/weather.model';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-card',
  templateUrl: './weather-card.component.html',
  styleUrls: ['./weather-card.component.scss']
})
export class WeatherCardComponent {
  @Input() weatherData!: WeatherData;

  constructor(private weatherService: WeatherService) {}

  /**
   * Obtener URL del icono del clima
   */
  getWeatherIconUrl(): string {
    if (this.weatherData?.weather?.[0]?.icon) {
      return this.weatherService.getWeatherIconUrl(this.weatherData.weather[0].icon);
    }
    return '';
  }

  /**
   * Obtener descripción del clima
   */
  getWeatherDescription(): string {
    return this.weatherData?.weather?.[0]?.description || '';
  }

  /**
   * Obtener temperatura actual
   */
  getTemperature(): number {
    return this.weatherData?.main?.temp || 0;
  }

  /**
   * Obtener sensación térmica
   */
  getFeelsLike(): number {
    return this.weatherData?.main?.feels_like || 0;
  }

  /**
   * Obtener temperatura mínima
   */
  getMinTemperature(): number {
    return this.weatherData?.main?.temp_min || 0;
  }

  /**
   * Obtener temperatura máxima
   */
  getMaxTemperature(): number {
    return this.weatherData?.main?.temp_max || 0;
  }

  /**
   * Obtener humedad
   */
  getHumidity(): number {
    return this.weatherData?.main?.humidity || 0;
  }

  /**
   * Obtener velocidad del viento
   */
  getWindSpeed(): number {
    return this.weatherData?.wind?.speed || 0;
  }

  /**
   * Obtener presión
   */
  getPressure(): number {
    return this.weatherData?.main?.pressure || 0;
  }

  /**
   * Obtener visibilidad en km
   */
  getVisibility(): number {
    return (this.weatherData?.visibility || 0) / 1000;
  }
}

