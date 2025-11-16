# 🚀 Guía de Instalación Detallada

Esta guía te llevará paso a paso en la instalación y configuración de la aplicación Filtros AR.

---

## ✅ Prerrequisitos

### 1. Node.js y npm

```bash
# Verificar instalación
node --version  # Debe ser >= 18.0.0
npm --version   # Debe ser >= 8.0.0

# Si no está instalado, descargar desde:
# https://nodejs.org/
```

### 2. React Native CLI

```bash
# Instalar globalmente
npm install -g react-native-cli

# Verificar
react-native --version
```

### 3. Yarn (Recomendado)

```bash
# Instalar Yarn
npm install -g yarn

# Verificar
yarn --version
```

---

## 📱 Configuración iOS

### 1. Xcode

- Descargar Xcode 14+ desde App Store
- Instalar Command Line Tools:
  ```bash
  xcode-select --install
  ```

### 2. CocoaPods

```bash
# Instalar CocoaPods
sudo gem install cocoapods

# Verificar
pod --version  # Debe ser >= 1.11.0
```

### 3. Configurar dispositivo

- Conectar iPhone/iPad
- Confiar en la computadora
- Habilitar "Modo Desarrollador" en Ajustes > Privacidad y Seguridad

---

## 🤖 Configuración Android

### 1. Android Studio

- Descargar desde: https://developer.android.com/studio
- Instalar con Android SDK Platform 34

### 2. Java Development Kit (JDK)

```bash
# Verificar instalación
java -version  # Debe ser JDK 17 o superior

# En macOS con Homebrew:
brew install openjdk@17
```

### 3. Variables de entorno

Agregar a `~/.zshrc` o `~/.bash_profile`:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Recargar:
```bash
source ~/.zshrc
```

### 4. Configurar dispositivo o emulador

**Dispositivo Físico**:
```bash
# Habilitar "Opciones de Desarrollador"
# Habilitar "Depuración USB"
# Conectar y verificar
adb devices
```

**Emulador**:
- Abrir Android Studio > AVD Manager
- Crear nuevo dispositivo virtual
- Iniciar emulador

---

## 📦 Instalación del Proyecto

### Paso 1: Clonar o descargar el proyecto

```bash
# Si es un repositorio git
git clone <url-del-repo>
cd filters

# Si es un ZIP
unzip filters.zip
cd filters
```

### Paso 2: Instalar dependencias de Node

```bash
# Con Yarn (recomendado)
yarn install

# O con npm
npm install
```

**Tiempo estimado**: 5-10 minutos

### Paso 3: Instalar dependencias nativas iOS

```bash
cd ios
pod install
cd ..
```

**Tiempo estimado**: 5-15 minutos

### Paso 4: Agregar asset del bigote

```bash
# El archivo mustache.png debe estar en:
# /assets/overlays/mustache.png

# Ver assets/overlays/README.md para instrucciones
# sobre cómo obtener o crear el asset
```

---

## ▶️ Ejecutar la Aplicación

### iOS

```bash
# Opción 1: Usando CLI
yarn ios

# Opción 2: Dispositivo específico
yarn ios --device "iPhone de Juan"

# Opción 3: Desde Xcode
# Abrir ios/FiltrosApp.xcworkspace en Xcode
# Seleccionar dispositivo
# Presionar ▶️ Run
```

### Android

```bash
# Opción 1: Usando CLI
yarn android

# Opción 2: Especificar dispositivo
adb devices  # Listar dispositivos
yarn android --deviceId=<device-id>

# Opción 3: Desde Android Studio
# Abrir la carpeta 'android' en Android Studio
# Seleccionar dispositivo
# Presionar ▶️ Run
```

---

## 🔧 Solución de Problemas de Instalación

### Error: "xcrun: error: SDK "iphoneos" cannot be located"

**Solución**:
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
```

---

### Error: "Unable to boot simulator"

**Solución**:
```bash
# Reiniciar simulador
xcrun simctl shutdown all
killall Simulator
```

---

### Error: "EACCES: permission denied" (npm)

**Solución**:
```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

---

### Error: "Command PhaseScriptExecution failed"

**Solución**:
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

---

### Error: "Android SDK not found"

**Solución**:
```bash
# Verificar variables de entorno
echo $ANDROID_HOME

# Debe apuntar a algo como:
# /Users/tu-usuario/Library/Android/sdk
```

---

### Error: "Task :app:installDebug FAILED"

**Solución**:
```bash
cd android
./gradlew clean
cd ..
yarn android
```

---

### Error: "Metro bundler stuck at loading"

**Solución**:
```bash
# Limpiar caché
yarn start --reset-cache

# O
rm -rf node_modules
yarn install
```

---

## ✨ Verificar Instalación

### Checklist de verificación:

- [ ] App se ejecuta sin crashes
- [ ] Solicita permisos de cámara
- [ ] Muestra preview de cámara frontal
- [ ] Detecta rostro (indicador verde)
- [ ] Muestra bigote sobre la cara (si agregaste el asset)
- [ ] El bigote sigue los movimientos faciales

---

## 📱 Ejecutar en Dispositivo Físico

### iOS - Certificado de Desarrollo

1. Abrir `ios/FiltrosApp.xcworkspace` en Xcode
2. Seleccionar proyecto en el navegador
3. En "Signing & Capabilities":
   - Seleccionar tu Team
   - Cambiar Bundle Identifier si es necesario
4. Conectar iPhone
5. Confiar en el certificado en el iPhone:
   - Ajustes > General > VPN y Gestión de Dispositivos
   - Confiar en el desarrollador

### Android - Depuración USB

1. En el dispositivo:
   - Configuración > Acerca del teléfono
   - Tocar 7 veces "Número de compilación"
   - Configuración > Opciones de Desarrollador
   - Activar "Depuración USB"
2. Conectar dispositivo
3. Aceptar la solicitud de depuración USB
4. Ejecutar: `yarn android`

---

## 🎯 Próximos Pasos

Una vez instalado exitosamente:

1. Lee el [README.md](./README.md) para entender las características
2. Revisa el [TECHNICAL_GUIDE.md](./TECHNICAL_GUIDE.md) para desarrollo
3. Prueba agregar nuevos filtros siguiendo las fases

---

## 💡 Consejos

- **Usa dispositivos físicos** para mejor rendimiento de AR
- **Cierra otras apps** para liberar memoria
- **Buena iluminación** mejora la detección facial
- **Evita fondos complejos** para mejor performance

---

## 📞 Soporte

Si tienes problemas:

1. Revisa la sección de Troubleshooting arriba
2. Consulta el [README.md](./README.md) sección Troubleshooting
3. Abre un issue en GitHub

---

¡Listo! Ya tienes todo configurado para desarrollar filtros AR. 🎉
