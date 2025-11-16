# 🎭 Filtros AR - App de Filtros en Tiempo Real

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-FF6B9D)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.73-61DAFB)
![License](https://img.shields.io/badge/license-MIT-green)

**Aplicación móvil de filtros AR tipo Snapchat/Instagram con detección facial en tiempo real**

[Características](#-características) • [Instalación](#-instalación) • [Uso](#-uso) • [Arquitectura](#-arquitectura) • [Roadmap](#-roadmap)

</div>

---

## 📖 Descripción

**Filtros AR** es una aplicación móvil desarrollada con **React Native** que permite aplicar filtros de realidad aumentada sobre el rostro del usuario en tiempo real. La primera versión incluye un filtro de **bigote** que se posiciona y adapta dinámicamente a los movimientos faciales.

La aplicación utiliza tecnología de vanguardia para detección facial y procesamiento de frames de alta velocidad, ofreciendo una experiencia fluida y responsiva comparable a las aplicaciones de filtros líderes del mercado.

### 🎯 Objetivos del Proyecto

- ✅ Detección facial en tiempo real con alta precisión
- ✅ Filtros AR superpuestos de forma natural y fluida
- ✅ Arquitectura escalable para agregar múltiples filtros
- ✅ Rendimiento optimizado (60 FPS en preview de cámara)
- ✅ Código limpio siguiendo mejores prácticas de React Native

---

## ✨ Características

### Funcionalidades Actuales (v1.0)

- 📸 **Cámara frontal en tiempo real** con preview de alta calidad
- 👤 **Detección facial automática** usando ML Kit / Vision
- 🥸 **Filtro de bigote** que se adapta al rostro
- 📐 **Tracking inteligente** que sigue movimientos, rotaciones y escalas
- 🎨 **Suavizado de movimiento** para evitar jitter y parpadeos
- 🔐 **Gestión de permisos** de cámara con UI nativa
- 📱 **Soporte completo** para iOS y Android
- ⚡ **Alto rendimiento** optimizado para dispositivos móviles

### Próximamente (Roadmap)

- 🕶️ Filtro de gafas de sol
- 👑 Filtros de coronas y sombreros
- 🎨 Filtros de maquillaje virtual
- 📷 Captura de fotos con filtros aplicados
- 🎥 Grabación de videos con filtros
- 💾 Galería de filtros guardados
- 🌈 Filtros de color y efectos visuales
- 🎭 Múltiples filtros simultáneos

---

## 🎨 Branding e Identidad Visual

### Paleta de Colores

```css
/* Colores Principales */
--primary: #FF6B9D        /* Rosa vibrante - Color principal */
--secondary: #C44569      /* Rosa oscuro - Accentos */
--accent: #FFA07A         /* Salmón - Highlights */

/* Colores de UI */
--background: #1A1A1A     /* Gris oscuro - Fondo principal */
--surface: #2D2D2D        /* Gris medio - Tarjetas */
--text-primary: #FFFFFF   /* Blanco - Texto principal */
--text-secondary: #B0B0B0 /* Gris claro - Texto secundario */

/* Colores de Estado */
--success: #4CAF50        /* Verde - Cara detectada */
--error: #FF5252          /* Rojo - Errores */
--warning: #FFC107        /* Amarillo - Advertencias */
--info: #2196F3           /* Azul - Información */
```

### Tipografía

- **Fuente Principal**: SF Pro Display (iOS) / Roboto (Android)
- **Fuente Secundaria**: SF Pro Text / Roboto Regular
- **Tamaños**:
  - Títulos: 24px - 32px (Bold)
  - Subtítulos: 18px - 20px (Semibold)
  - Cuerpo: 14px - 16px (Regular)
  - Pequeño: 12px (Regular)

### Logo y Estilo

- **Estilo**: Moderno, minimalista, juguetón
- **Iconografía**: Líneas redondeadas, estilo "friendly"
- **Animaciones**: Suaves, con easing natural
- **Sombras**: Sutiles, elevación mínima

---

## 🛠️ Tecnologías y Plataforma

### Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React Native** | 0.73.0 | Framework principal |
| **React** | 18.2.0 | Librería UI |
| **VisionCamera** | 3.8.0+ | Motor de cámara de alto rendimiento |
| **Face Detector** | 2.0.0+ | Detección facial ML |
| **Reanimated** | 3.6.0+ | Animaciones nativas |
| **Skia** | 0.1.221+ | Renderizado 2D avanzado |
| **Worklets** | 0.2.0+ | Procesamiento en hilos separados |

### Plataformas Soportadas

- ✅ **iOS**: 12.0+
- ✅ **Android**: API 23+ (Android 6.0 Marshmallow)

### Arquitectura de Hardware

- **CPU**: ARM64 (arm64-v8a) recomendado
- **RAM**: Mínimo 2GB
- **Cámara**: Frontal requerida
- **Sensores**: Acelerómetro (opcional para orientación)

---

## 📦 Instalación

### Prerrequisitos

```bash
# Node.js 18+
node --version

# Yarn o npm
yarn --version

# React Native CLI
npm install -g react-native-cli

# Para iOS: CocoaPods
sudo gem install cocoapods

# Para iOS: Xcode 14+
# Para Android: Android Studio + Android SDK
```

### Instalación del Proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/filtros-ar.git
cd filtros-ar

# 2. Instalar dependencias
yarn install
# o
npm install

# 3. Para iOS: Instalar pods
cd ios && pod install && cd ..

# 4. Agregar el asset del bigote
# Coloca tu archivo mustache.png en:
# /assets/overlays/mustache.png
# Ver /assets/overlays/README.md para más detalles
```

### Ejecutar la Aplicación

```bash
# iOS
yarn ios
# o específicamente
yarn react-native run-ios

# Android
yarn android
# o específicamente
yarn react-native run-android

# Iniciar Metro Bundler (si no se inicia automáticamente)
yarn start
```

---

## 🚀 Uso

### Primera Ejecución

1. **Otorga permisos de cámara** cuando la app lo solicite
2. La cámara frontal se activará automáticamente
3. Coloca tu rostro frente a la cámara
4. El bigote aparecerá automáticamente sobre tu cara
5. Mueve tu cabeza para ver el tracking en acción

### Controles

- **Indicador verde**: Cara detectada correctamente
- **Indicador rojo**: Buscando cara
- El filtro se ajusta automáticamente a la escala y rotación de tu rostro

---

## 🏗️ Arquitectura

### Estructura del Proyecto

```
filtros-ar/
├── src/
│   ├── components/          # Componentes React
│   │   ├── CameraView.js    # Componente principal de cámara
│   │   └── FaceOverlay.js   # Overlay del bigote
│   ├── hooks/               # Custom Hooks
│   │   └── useFaceDetection.js
│   ├── processors/          # Frame Processors
│   │   └── faceProcessorPlugin.js
│   └── utils/               # Utilidades
│       └── calculatePositions.js
├── assets/
│   └── overlays/
│       ├── mustache.png     # Asset del bigote
│       └── README.md
├── ios/                     # Proyecto iOS nativo
├── android/                 # Proyecto Android nativo
├── App.tsx                  # Componente raíz
└── package.json
```

### Flujo de Datos

```
┌─────────────────┐
│  VisionCamera   │ Captura frames a 30 FPS
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Frame Processor │ Detecta rostro a 5 FPS
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Face Landmarks  │ Extrae puntos clave
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ useFaceDetection│ Suaviza y calcula posición
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  FaceOverlay    │ Renderiza bigote
└─────────────────┘
```

### Componentes Clave

#### 1. **CameraView.js**
- Gestión de permisos
- Inicialización de VisionCamera
- Integración del Frame Processor
- UI de estado (cargando, error, permiso denegado)

#### 2. **faceProcessorPlugin.js**
- Procesa frames en hilo separado (Worklet)
- Detecta rostros usando ML
- Extrae landmarks relevantes (nariz, boca, ojos)
- Optimizado para 5 FPS (balance rendimiento/precisión)

#### 3. **useFaceDetection.js**
- Custom Hook para gestión de estado facial
- Suavizado de movimientos (anti-jitter)
- Cálculo de posiciones en tiempo real
- Gestión de permisos de cámara

#### 4. **calculatePositions.js**
- Funciones puras para cálculos matemáticos
- Interpolación de puntos
- Cálculo de distancias y ángulos
- Algoritmos de suavizado

#### 5. **FaceOverlay.js**
- Renderizado del PNG del bigote
- Transformaciones CSS (position, rotate, scale)
- Optimizado para no bloquear el hilo principal

---

## 🧪 Testing

```bash
# Ejecutar tests
yarn test

# Tests con coverage
yarn test --coverage

# Lint
yarn lint

# Format
yarn format
```

---

## 📱 Configuración de Dispositivos

### iOS

1. Abrir `ios/FiltrosApp.xcworkspace` en Xcode
2. Seleccionar tu equipo de desarrollo
3. Conectar un dispositivo físico (recomendado para AR)
4. Run en Xcode o `yarn ios --device`

### Android

1. Habilitar "Modo Desarrollador" en tu dispositivo
2. Habilitar "Depuración USB"
3. Conectar dispositivo
4. `adb devices` para verificar conexión
5. `yarn android`

> ⚠️ **Nota**: Se recomienda usar dispositivos físicos para mejor rendimiento de AR

---

## 🐛 Troubleshooting

### Problema: El bigote aparece desplazado
**Solución**: Ajustar multiplicadores en `calculatePositions.js`

### Problema: Parpadeo del filtro
**Solución**: Aumentar el factor de suavizado en `useFaceDetection.js`

### Problema: Rendimiento lento en Android
**Solución**: Reducir `frameProcessorFps` en `CameraView.js`

### Problema: Permisos denegados
**Solución**: Ir a Configuración > App > Permisos > Cámara

---

## 🗺️ Roadmap

### Versión 1.1 (Próxima)
- [ ] Captura de fotos con filtros
- [ ] Selector de filtros (bigote, gafas)
- [ ] Filtro de gafas de sol

### Versión 1.2
- [ ] Grabación de videos
- [ ] Filtro de sombrero
- [ ] Filtro de corona

### Versión 2.0
- [ ] Maquillaje virtual
- [ ] Filtros 3D
- [ ] Compartir en redes sociales
- [ ] Editor de filtros personalizados

---

## 👥 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más información.

---

## 📞 Contacto

- **Proyecto**: [GitHub](https://github.com/tu-usuario/filtros-ar)
- **Documentación Técnica**: Ver `TECHNICAL_GUIDE.md`
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/filtros-ar/issues)

---

## 🙏 Agradecimientos

- [React Native](https://reactnative.dev/)
- [VisionCamera](https://github.com/mrousavy/react-native-vision-camera)
- [React Native Skia](https://shopify.github.io/react-native-skia/)
- [ML Kit](https://developers.google.com/ml-kit)

---

<div align="center">

**¡Hecho con ❤️ usando React Native!**

</div>
