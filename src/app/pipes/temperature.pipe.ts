import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe para formatear temperatura
 * Convierte Kelvin a Celsius o Fahrenheit
 */
@Pipe({
  name: 'temperature',
  standalone: false
})
export class TemperaturePipe implements PipeTransform {
  transform(value: number, unit: 'celsius' | 'fahrenheit' = 'celsius'): string {
    if (value == null || isNaN(value)) {
      return '--';
    }

    // Si el valor es muy alto, probablemente está en Kelvin
    if (value > 100) {
      value = value - 273.15;
    }

    if (unit === 'fahrenheit') {
      const fahrenheit = (value * 9/5) + 32;
      return `${Math.round(fahrenheit)}°F`;
    }

    return `${Math.round(value)}°C`;
  }
}

