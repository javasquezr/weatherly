# 🌤️ Weatherly – App del Clima

Aplicación Angular moderna para consultar el clima en tiempo real de cualquier ciudad usando la API de OpenWeatherMap.

## 🎯 Características

- 🔍 Búsqueda de clima por ciudad
- 📍 Geolocalización automática
- 🌡️ Información detallada del clima actual
- 📊 Pronóstico extendido (5 días)
- 🎨 Diseño moderno y responsive
- 🌓 Modo claro/oscuro
- 💾 Historial de búsquedas recientes
- 🌍 Múltiples ciudades favoritas

## 🛠️ Tecnologías

- **Angular** 17+
- **Angular Material** - Componentes UI
- **RxJS** - Programación reactiva
- **HTTPClient** - Consumo de APIs REST
- **OpenWeatherMap API** - Datos del clima
- **TypeScript** - Lenguaje principal
- **Pipes personalizados** - Formateo de datos

## 🔑 Configuración de API

1. Obtén una API key gratuita en [OpenWeatherMap](https://openweathermap.org/api)
2. Crea un archivo `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  openWeatherApiKey: 'TU_API_KEY_AQUI',
  openWeatherApiUrl: 'https://api.openweathermap.org/data/2.5'
};
```

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
ng serve

# Compilar para producción
ng build --prod
```

## 🚀 Uso

1. **Buscar clima:** Escribe el nombre de una ciudad en el buscador
2. **Ver detalles:** Haz clic en una ciudad para ver información detallada
3. **Agregar a favoritos:** Guarda ciudades para acceso rápido
4. **Geolocalización:** Permite acceso a tu ubicación para clima automático

## 📁 Estructura del Proyecto

```
weatherly/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── weather-search/
│   │   │   ├── weather-card/
│   │   │   ├── weather-detail/
│   │   │   └── weather-forecast/
│   │   ├── models/
│   │   │   └── weather.model.ts
│   │   ├── services/
│   │   │   └── weather.service.ts
│   │   ├── pipes/
│   │   │   ├── temperature.pipe.ts
│   │   │   └── date-format.pipe.ts
│   │   └── app.module.ts
│   └── environments/
└── README.md
```

## 🎨 Capturas

*Capturas de pantalla del proyecto*

## 🔗 Demo

[Ver Demo en StackBlitz](https://stackblitz.com/) o [GitHub Pages](https://github.com/tu-usuario/angular-portfolio/weatherly)

## 📝 Licencia

MIT License

---

**Desarrollado con ❤️ usando Angular**

