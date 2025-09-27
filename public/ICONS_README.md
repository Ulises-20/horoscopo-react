# Iconos para PWA del Horóscopo React

Este directorio contiene los iconos para la Progressive Web App del Horóscopo React.

## Estructura de iconos requerida:

### Android (android/)

- android-launchericon-48-48.png
- android-launchericon-72-72.png
- android-launchericon-96-96.png
- android-launchericon-144-144.png
- android-launchericon-192-192.png
- android-launchericon-512-512.png

### iOS (ios/)

- Múltiples tamaños desde 16x16 hasta 1024x1024

### Windows 11 (windows11/)

- Tiles y logos para diferentes escalas

## Generación de iconos

Para generar todos los iconos desde el SVG base, se recomienda usar:

1. PWA Asset Generator
2. RealFaviconGenerator
3. O cualquier herramienta de conversión SVG a PNG

El icono base es `horoscope-icon.svg` que contiene:

- Fondo con gradiente celestial
- Símbolos zodiacales alrededor del círculo
- Sol y luna centrales
- Estrellas decorativas
- Colores dorados y místicos

## Comando para generar (ejemplo):

```bash
npx pwa-asset-generator horoscope-icon.svg public --manifest public/manifest.json
```
