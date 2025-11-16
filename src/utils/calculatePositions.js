/**
 * calculatePositions.js
 *
 * Utilidades para calcular posiciones, escalas y rotaciones
 * del bigote basándose en los landmarks faciales detectados.
 */

/**
 * Calcula la distancia euclidiana entre dos puntos
 * @param {Object} point1 - {x, y}
 * @param {Object} point2 - {x, y}
 * @returns {number} - Distancia entre los puntos
 */
export const calculateDistance = (point1, point2) => {
  if (!point1 || !point2) return 0;
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Calcula el ángulo entre dos puntos en grados
 * @param {Object} point1 - {x, y}
 * @param {Object} point2 - {x, y}
 * @returns {number} - Ángulo en grados
 */
export const calculateAngle = (point1, point2) => {
  if (!point1 || !point2) return 0;
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

/**
 * Interpola entre dos puntos
 * @param {Object} point1 - {x, y}
 * @param {Object} point2 - {x, y}
 * @param {number} factor - Factor de interpolación (0-1)
 * @returns {Object} - Punto interpolado {x, y}
 */
export const interpolatePoint = (point1, point2, factor = 0.5) => {
  if (!point1 || !point2) return null;
  return {
    x: point1.x + (point2.x - point1.x) * factor,
    y: point1.y + (point2.y - point1.y) * factor,
  };
};

/**
 * Calcula la posición del bigote basándose en landmarks faciales
 * @param {Object} landmarks - Landmarks detectados del rostro
 * @param {Object} screenDimensions - {width, height} de la pantalla
 * @returns {Object} - {x, y, scale, rotation}
 */
export const calculateMustachePosition = (landmarks, screenDimensions) => {
  if (!landmarks || !landmarks.nose || !landmarks.upperLip) {
    return null;
  }

  const {nose, upperLip, leftMouth, rightMouth} = landmarks;

  // Posición: punto medio entre nariz y labio superior
  const position = interpolatePoint(nose, upperLip, 0.6);

  // Escala: basada en el ancho de la boca
  let scale = 80; // Escala por defecto
  if (leftMouth && rightMouth) {
    const mouthWidth = calculateDistance(leftMouth, rightMouth);
    // El bigote será 1.2x el ancho de la boca
    scale = mouthWidth * 1.2;
  }

  // Rotación: basada en la inclinación de la boca
  let rotation = 0;
  if (leftMouth && rightMouth) {
    rotation = calculateAngle(leftMouth, rightMouth);
  }

  return {
    x: position.x,
    y: position.y,
    scale,
    rotation,
  };
};

/**
 * Suaviza valores usando interpolación lineal (para reducir jitter)
 * @param {number} current - Valor actual
 * @param {number} target - Valor objetivo
 * @param {number} smoothFactor - Factor de suavizado (0-1, menor = más suave)
 * @returns {number} - Valor suavizado
 */
export const smoothValue = (current, target, smoothFactor = 0.3) => {
  if (current === null || current === undefined) return target;
  return current + (target - current) * smoothFactor;
};

/**
 * Suaviza un objeto de posición completo
 * @param {Object} current - Posición actual {x, y, scale, rotation}
 * @param {Object} target - Posición objetivo {x, y, scale, rotation}
 * @param {number} smoothFactor - Factor de suavizado
 * @returns {Object} - Posición suavizada
 */
export const smoothPosition = (current, target, smoothFactor = 0.3) => {
  if (!current) return target;
  if (!target) return current;

  return {
    x: smoothValue(current.x, target.x, smoothFactor),
    y: smoothValue(current.y, target.y, smoothFactor),
    scale: smoothValue(current.scale, target.scale, smoothFactor),
    rotation: smoothValue(current.rotation, target.rotation, smoothFactor),
  };
};
