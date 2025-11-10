import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { WeatherData, WeatherForecast, City } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'demo_key'; // Reemplazar con tu API key
  private apiUrl = 'https://api.openweathermap.org/data/2.5';
  private recentSearchesSubject = new BehaviorSubject<City[]>([]);
  public recentSearches$ = this.recentSearchesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadRecentSearches();
  }

  /**
   * Obtener clima actual por nombre de ciudad
   */
  getWeatherByCity(cityName: string): Observable<WeatherData> {
    const params = new HttpParams()
      .set('q', cityName)
      .set('appid', this.apiKey)
      .set('units', 'metric')
      .set('lang', 'es');

    return this.http.get<WeatherData>(`${this.apiUrl}/weather`, { params }).pipe(
      map((data) => {
        // Agregar a búsquedas recientes
        this.addToRecentSearches({
          id: data.id,
          name: data.name,
          country: data.sys.country,
          lat: data.coord.lat,
          lon: data.coord.lon
        });
        return data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Obtener clima por coordenadas
   */
  getWeatherByCoordinates(lat: number, lon: number): Observable<WeatherData> {
    const params = new HttpParams()
      .set('lat', lat.toString())
      .set('lon', lon.toString())
      .set('appid', this.apiKey)
      .set('units', 'metric')
      .set('lang', 'es');

    return this.http.get<WeatherData>(`${this.apiUrl}/weather`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtener pronóstico extendido (5 días)
   */
  getForecast(cityName: string): Observable<WeatherForecast> {
    const params = new HttpParams()
      .set('q', cityName)
      .set('appid', this.apiKey)
      .set('units', 'metric')
      .set('lang', 'es')
      .set('cnt', '40'); // 5 días * 8 intervalos de 3 horas

    return this.http.get<WeatherForecast>(`${this.apiUrl}/forecast`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtener pronóstico por coordenadas
   */
  getForecastByCoordinates(lat: number, lon: number): Observable<WeatherForecast> {
    const params = new HttpParams()
      .set('lat', lat.toString())
      .set('lon', lon.toString())
      .set('appid', this.apiKey)
      .set('units', 'metric')
      .set('lang', 'es')
      .set('cnt', '40');

    return this.http.get<WeatherForecast>(`${this.apiUrl}/forecast`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Agregar ciudad a búsquedas recientes
   */
  private addToRecentSearches(city: City): void {
    const recent = this.recentSearchesSubject.value;
    // Eliminar si ya existe
    const filtered = recent.filter(c => c.id !== city.id);
    // Agregar al inicio
    const updated = [city, ...filtered].slice(0, 5); // Máximo 5
    this.recentSearchesSubject.next(updated);
    this.saveRecentSearches(updated);
  }

  /**
   * Cargar búsquedas recientes desde LocalStorage
   */
  private loadRecentSearches(): void {
    const stored = localStorage.getItem('weatherly_recent_searches');
    if (stored) {
      try {
        const cities = JSON.parse(stored);
        this.recentSearchesSubject.next(cities);
      } catch (error) {
        console.error('Error al cargar búsquedas recientes:', error);
      }
    }
  }

  /**
   * Guardar búsquedas recientes en LocalStorage
   */
  private saveRecentSearches(cities: City[]): void {
    try {
      localStorage.setItem('weatherly_recent_searches', JSON.stringify(cities));
    } catch (error) {
      console.error('Error al guardar búsquedas recientes:', error);
    }
  }

  /**
   * Obtener icono del clima
   */
  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  /**
   * Manejo de errores
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      switch (error.status) {
        case 404:
          errorMessage = 'Ciudad no encontrada';
          break;
        case 401:
          errorMessage = 'API key inválida';
          break;
        case 429:
          errorMessage = 'Demasiadas solicitudes. Intenta más tarde';
          break;
        default:
          errorMessage = `Error: ${error.status} - ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}

