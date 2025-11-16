# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir a Filtros AR! Este documento proporciona pautas para contribuir al proyecto.

---

## 📋 Código de Conducta

Este proyecto sigue un código de conducta. Al participar, se espera que mantengas un ambiente respetuoso y profesional.

---

## 🚀 Cómo Contribuir

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/tu-usuario/filtros-ar.git
cd filtros-ar

# Agregar upstream
git remote add upstream https://github.com/original/filtros-ar.git
```

### 2. Crear una Rama

```bash
# Crear rama desde main
git checkout -b feature/nombre-descriptivo

# Ejemplos de nombres de ramas:
# feature/glasses-filter
# fix/mustache-positioning
# docs/improve-readme
# refactor/calculate-positions
```

### 3. Hacer Cambios

- Sigue las [Buenas Prácticas](#-buenas-prácticas)
- Escribe código limpio y comentado
- Agrega tests si es aplicable

### 4. Commit

```bash
# Seguir Conventional Commits
git commit -m "feat: add glasses filter"
git commit -m "fix: mustache positioning on rotated faces"
git commit -m "docs: update installation guide"
```

**Tipos de commits**:
- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `docs`: Documentación
- `style`: Formato, sin cambios de código
- `refactor`: Refactorización
- `test`: Agregar tests
- `chore`: Mantenimiento

### 5. Push y Pull Request

```bash
# Push a tu fork
git push origin feature/nombre-descriptivo

# Crear Pull Request en GitHub
# Usar la plantilla de PR
```

---

## ✅ Buenas Prácticas

### Código

```javascript
// ✅ BIEN: Nombres descriptivos
const calculateMustachePosition = (landmarks) => { ... };

// ❌ MAL: Nombres ambiguos
const calc = (data) => { ... };

// ✅ BIEN: Comentarios útiles
// Interpola 60% del camino desde nariz a labio superior
const position = interpolatePoint(nose, upperLip, 0.6);

// ❌ MAL: Comentarios obvios
// Llama a interpolatePoint
const position = interpolatePoint(nose, upperLip, 0.6);
```

### Estructura

- Un componente por archivo
- Funciones puras para utilities
- Props tipadas (usar PropTypes o TypeScript)
- Destructuring de props

```javascript
// ✅ BIEN
const FaceOverlay = ({position, visible = true}) => {
  // ...
};

// ❌ MAL
const FaceOverlay = (props) => {
  const position = props.position;
  const visible = props.visible;
  // ...
};
```

### Performance

- Usar `React.memo` para componentes que re-renderizan frecuentemente
- Usar `useCallback` y `useMemo` apropiadamente
- Evitar cálculos pesados en render
- Optimizar assets (comprimir imágenes)

### Estilos

```javascript
// ✅ BIEN: StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});

// ❌ MAL: Inline styles en cada render
<View style={{flex: 1, backgroundColor: '#000'}}>
```

---

## 🧪 Testing

```bash
# Ejecutar tests antes de commit
yarn test

# Ejecutar linter
yarn lint

# Formatear código
yarn format
```

---

## 📝 Documentación

Al agregar nuevas funcionalidades:

1. **Actualizar README.md**: Agregar a características
2. **Actualizar TECHNICAL_GUIDE.md**: Documentar arquitectura
3. **Comentar código complejo**: Explicar el "por qué"
4. **Agregar JSDoc**: Para funciones públicas

```javascript
/**
 * Calcula la posición del bigote basándose en landmarks faciales
 * @param {Object} landmarks - Landmarks detectados del rostro
 * @param {Object} screenDimensions - {width, height} de la pantalla
 * @returns {Object} - {x, y, scale, rotation} o null si no hay datos
 */
export const calculateMustachePosition = (landmarks, screenDimensions) => {
  // ...
};
```

---

## 🎨 Estilo de Código

Este proyecto usa:

- **ESLint**: Para linting
- **Prettier**: Para formateo
- **Configuración**: Ver `.eslintrc.js` y `.prettierrc.js`

```bash
# Auto-formatear
yarn format

# Verificar lint
yarn lint
```

### Convenciones

- **Indentación**: 2 espacios
- **Comillas**: Simples (`'`) para strings
- **Punto y coma**: Siempre (`;`)
- **Trailing comma**: Siempre en objetos/arrays multi-línea
- **Arrow functions**: Preferir sobre `function`
- **Const/Let**: Nunca `var`

---

## 🐛 Reportar Bugs

### Template de Issue

```markdown
**Descripción del Bug**
Descripción clara del problema.

**Pasos para Reproducir**
1. Ir a '...'
2. Hacer click en '...'
3. Ver error

**Comportamiento Esperado**
Lo que debería pasar.

**Screenshots**
Si aplica, agregar screenshots.

**Entorno**
- OS: [iOS 17.0 / Android 13]
- Dispositivo: [iPhone 14 / Samsung Galaxy S23]
- Versión de la App: [1.0.0]

**Información Adicional**
Cualquier otro contexto.
```

---

## ✨ Sugerir Nuevas Funcionalidades

### Template de Feature Request

```markdown
**Funcionalidad Solicitada**
Descripción clara de la funcionalidad.

**Problema que Resuelve**
¿Qué problema soluciona esta funcionalidad?

**Solución Propuesta**
¿Cómo debería funcionar?

**Alternativas Consideradas**
Otras soluciones que pensaste.

**Información Adicional**
Mockups, referencias, etc.
```

---

## 🏗️ Áreas de Contribución

### Prioridades Actuales

1. **Nuevos Filtros**:
   - Gafas de sol
   - Corona
   - Sombrero
   - Maquillaje

2. **Funcionalidades**:
   - Captura de fotos
   - Grabación de video
   - Selector de filtros

3. **Optimización**:
   - Mejorar performance en Android
   - Reducir uso de memoria
   - Optimizar detección facial

4. **Documentación**:
   - Tutoriales en video
   - Ejemplos de código
   - Traducciones

### ¿No sabes por dónde empezar?

Busca issues etiquetados con:
- `good first issue`: Ideal para principiantes
- `help wanted`: Buscamos ayuda
- `documentation`: Mejoras de docs

---

## 📦 Agregar Nuevos Filtros

Ver [TECHNICAL_GUIDE.md - Sección 7](./TECHNICAL_GUIDE.md#7-agregar-nuevos-filtros) para guía detallada.

**Checklist**:
- [ ] Asset PNG con transparencia
- [ ] Función de cálculo en `calculatePositions.js`
- [ ] Componente Overlay
- [ ] Integración en `useFaceDetection.js`
- [ ] Tests
- [ ] Documentación actualizada

---

## 🎯 Review Process

1. **Automated Checks**:
   - Linter debe pasar
   - Tests deben pasar
   - Build debe ser exitoso

2. **Code Review**:
   - Un maintainer revisará el código
   - Pueden pedir cambios
   - Sé receptivo a feedback

3. **Merge**:
   - Una vez aprobado, se hará merge
   - Tu código estará en la siguiente release

---

## 🏆 Reconocimiento

Los contribuidores serán:
- Listados en el README
- Mencionados en release notes
- Reconocidos en redes sociales del proyecto

---

## 📞 Contacto

- **Issues**: Para bugs y features
- **Discussions**: Para preguntas generales
- **Email**: Para temas privados

---

¡Gracias por contribuir a Filtros AR! 🎭✨
