/**
 * faceProcessorPlugin.js
 *
 * Frame Processor Plugin para detección facial en tiempo real.
 * Utiliza vision-camera-face-detector para detectar rostros y landmarks.
 */

import {Worklets} from 'react-native-worklets-core';

/**
 * Crea un frame processor que detecta rostros y landmarks
 * Este se ejecuta en un hilo separado para mejor rendimiento
 */
export const createFaceProcessor = (onFaceDetected) => {
  'worklet';

  return Worklets.createRunInContextFn((frame, faceDetector) => {
    'worklet';

    try {
      // Detectar rostros en el frame actual
      const faces = faceDetector.detect(frame);

      if (faces && faces.length > 0) {
        // Tomamos el primer rostro detectado
        const face = faces[0];

        // Extraer landmarks relevantes
        const landmarks = extractRelevantLandmarks(face);

        // Llamar al callback con los landmarks
        onFaceDetected({
          faceDetected: true,
          landmarks,
          bounds: face.bounds,
        });
      } else {
        onFaceDetected({
          faceDetected: false,
          landmarks: null,
          bounds: null,
        });
      }
    } catch (error) {
      console.error('Error en frame processor:', error);
      onFaceDetected({
        faceDetected: false,
        landmarks: null,
        bounds: null,
      });
    }
  });
};

/**
 * Extrae los landmarks relevantes para el filtro de bigote
 * @param {Object} face - Objeto de rostro detectado
 * @returns {Object} - Landmarks simplificados
 */
const extractRelevantLandmarks = (face) => {
  'worklet';

  const landmarks = face.landmarks || {};

  // Mapeo de landmarks según vision-camera-face-detector
  // Los nombres pueden variar según la versión de la librería
  return {
    // Nariz
    nose: landmarks.noseBase || landmarks.noseBottom || null,

    // Labios
    upperLip: landmarks.mouthTop || landmarks.upperLipTop || null,
    lowerLip: landmarks.mouthBottom || landmarks.lowerLipBottom || null,

    // Boca (esquinas)
    leftMouth: landmarks.mouthLeft || landmarks.leftMouth || null,
    rightMouth: landmarks.mouthRight || landmarks.rightMouth || null,

    // Ojos (para futuros filtros)
    leftEye: landmarks.leftEye || null,
    rightEye: landmarks.rightEye || null,

    // Centro de la cara
    faceCenter: landmarks.faceCenter || {
      x: face.bounds.x + face.bounds.width / 2,
      y: face.bounds.y + face.bounds.height / 2,
    },
  };
};

/**
 * Configuración recomendada para el frame processor
 */
export const FRAME_PROCESSOR_CONFIG = {
  fps: 5, // 5 FPS es suficiente para tracking suave
  autoFocus: 'on',
  faceDetectionMode: 'fast', // 'fast' o 'accurate'
  faceDetectionLandmarks: 'all', // 'all' o 'none'
  faceDetectionClassifications: 'none', // No necesitamos clasificaciones
};
