import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { WeatherForecast, ForecastItem } from '../../models/weather.model';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-forecast',
  templateUrl: './weather-forecast.component.html',
  styleUrls: ['./weather-forecast.component.scss']
})
export class WeatherForecastComponent implements OnInit, OnChanges {
  @Input() forecastData!: WeatherForecast;
  @Input() cityName!: string;

  dailyForecast: ForecastItem[] = [];

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.processForecast();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['forecastData'] && this.forecastData) {
      this.processForecast();
    }
  }

  /**
   * Procesar datos del pronóstico para agrupar por días
   */
  private processForecast(): void {
    if (!this.forecastData?.list) {
      return;
    }

    // Agrupar por día y tomar el pronóstico de mediodía de cada día
    const dailyData: { [key: string]: ForecastItem } = {};
    
    this.forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      const hour = date.getHours();

      // Preferir pronósticos alrededor de mediodía (11-15)
      if (!dailyData[dayKey] || (hour >= 11 && hour <= 15)) {
        dailyData[dayKey] = item;
      }
    });

    this.dailyForecast = Object.values(dailyData).slice(0, 5);
  }

  /**
   * Obtener URL del icono del clima
   */
  getWeatherIconUrl(iconCode: string): string {
    return this.weatherService.getWeatherIconUrl(iconCode);
  }

  /**
   * Obtener temperatura
   */
  getTemperature(item: ForecastItem): number {
    return item.main.temp;
  }

  /**
   * Obtener temperatura máxima
   */
  getMaxTemperature(item: ForecastItem): number {
    return item.main.temp_max;
  }

  /**
   * Obtener temperatura mínima
   */
  getMinTemperature(item: ForecastItem): number {
    return item.main.temp_min;
  }

  /**
   * Obtener descripción del clima
   */
  getDescription(item: ForecastItem): string {
    return item.weather[0]?.description || '';
  }
}

