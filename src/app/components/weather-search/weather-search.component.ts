import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { of, Observable } from 'rxjs';
import { WeatherService } from '../../services/weather.service';
import { WeatherData, City } from '../../models/weather.model';

@Component({
  selector: 'app-weather-search',
  templateUrl: './weather-search.component.html',
  styleUrls: ['./weather-search.component.scss']
})
export class WeatherSearchComponent implements OnInit {
  @Output() weatherSelected = new EventEmitter<WeatherData>();
  @Output() useLocation = new EventEmitter<void>();

  searchControl = new FormControl('');
  isLoading = false;
  errorMessage = '';
  recentSearches$: Observable<City[]> = this.weatherService.recentSearches$;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    // Búsqueda con debounce
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(value => {
      if (value && value.length > 2) {
        this.searchWeather(value);
      }
    });
  }

  /**
   * Buscar clima por ciudad
   */
  searchWeather(cityName: string): void {
    if (!cityName || cityName.trim().length === 0) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.weatherService.getWeatherByCity(cityName.trim()).pipe(
      catchError(error => {
        this.errorMessage = error.message || 'Error al buscar el clima';
        this.isLoading = false;
        return of(null);
      })
    ).subscribe(data => {
      this.isLoading = false;
      if (data) {
        this.weatherSelected.emit(data);
        this.searchControl.setValue('', { emitEvent: false });
      }
    });
  }

  /**
   * Seleccionar ciudad de búsquedas recientes
   */
  selectRecentCity(city: City): void {
    this.searchControl.setValue(city.name, { emitEvent: false });
    this.searchWeather(city.name);
  }

  /**
   * Usar geolocalización
   */
  onUseLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.useLocation.emit();
        },
        (error) => {
          this.errorMessage = 'No se pudo obtener tu ubicación';
        }
      );
    } else {
      this.errorMessage = 'Geolocalización no está disponible en tu navegador';
    }
  }

  /**
   * Limpiar búsqueda
   */
  clearSearch(): void {
    this.searchControl.setValue('');
    this.errorMessage = '';
  }
}

