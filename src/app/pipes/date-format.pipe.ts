import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe para formatear fechas del clima
 */
@Pipe({
  name: 'weatherDate',
  standalone: false
})
export class WeatherDatePipe implements PipeTransform {
  transform(value: number | string | Date, format: 'short' | 'long' | 'time' = 'short'): string {
    if (!value) {
      return '';
    }

    const date = typeof value === 'number' ? new Date(value * 1000) : new Date(value);

    if (isNaN(date.getTime())) {
      return '';
    }

    const options: Intl.DateTimeFormatOptions = {
      weekday: format === 'long' ? 'long' : 'short',
      day: 'numeric',
      month: format === 'long' ? 'long' : 'short',
      hour: format === 'time' ? '2-digit' : undefined,
      minute: format === 'time' ? '2-digit' : undefined
    };

    return date.toLocaleDateString('es-ES', options);
  }
}

