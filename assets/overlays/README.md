# Assets de Overlays

## Bigote (mustache.png)

Para que la aplicación funcione correctamente, necesitas agregar una imagen de bigote en este directorio.

### Especificaciones del Asset:

- **Nombre del archivo**: `mustache.png`
- **Formato**: PNG con transparencia (canal alpha)
- **Resolución recomendada**: 512x256 píxeles (ratio 2:1)
- **Tamaño**: Ligero, preferiblemente < 100KB
- **Fondo**: Completamente transparente
- **Estilo**: Simple, estilo cartoon o realista según preferencia

### Dónde conseguir el asset:

1. **Crear uno propio** con herramientas como:
   - Adobe Illustrator
   - Figma
   - Procreate
   - GIMP (gratuito)

2. **Descargar de bancos de imágenes gratuitos**:
   - Flaticon (https://www.flaticon.com/) - Buscar "mustache"
   - Freepik (https://www.freepik.com/)
   - PNG Wing (https://www.pngwing.com/)

3. **Usar generadores AI**:
   - DALL-E
   - Midjourney
   - Stable Diffusion

### Ejemplo de búsqueda:
```
"cartoon mustache transparent png"
"hipster mustache icon transparent"
"handlebar mustache png"
```

### Instalación:

Una vez que tengas el archivo `mustache.png`, simplemente colócalo en:
```
/assets/overlays/mustache.png
```

### Para testear sin asset real:

Puedes crear un placeholder simple:
```bash
# Crear un PNG simple de prueba (requiere ImageMagick)
convert -size 512x256 xc:none -fill black -draw "ellipse 256,128 200,50 0,360" mustache.png
```

---

## Futuros filtros

Este directorio puede expandirse con más overlays:
- `glasses.png` - Gafas
- `hat.png` - Sombrero
- `crown.png` - Corona
- `mask.png` - Máscara completa
- etc.

Cada asset debe seguir las mismas especificaciones de formato y transparencia.
