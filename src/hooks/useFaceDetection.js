/**
 * useFaceDetection.js
 *
 * Hook personalizado para gestionar la detección facial,
 * suavizar movimientos y calcular posiciones del bigote.
 */

import {useState, useCallback, useRef, useEffect} from 'react';
import {calculateMustachePosition, smoothPosition} from '../utils/calculatePositions';

/**
 * Hook para gestionar detección facial y posición del bigote
 * @param {Object} screenDimensions - {width, height}
 * @returns {Object} - {mustachePosition, onFaceDetected, faceDetected}
 */
export const useFaceDetection = (screenDimensions) => {
  const [faceDetected, setFaceDetected] = useState(false);
  const [mustachePosition, setMustachePosition] = useState(null);

  // Referencias para suavizado
  const lastPositionRef = useRef(null);
  const smoothFactorRef = useRef(0.3);

  /**
   * Callback cuando se detecta un rostro
   * Se ejecuta desde el frame processor
   */
  const onFaceDetected = useCallback((data) => {
    if (!data || !data.faceDetected) {
      setFaceDetected(false);
      // Mantener última posición por un momento
      return;
    }

    setFaceDetected(true);

    // Calcular nueva posición del bigote
    const newPosition = calculateMustachePosition(
      data.landmarks,
      screenDimensions
    );

    if (!newPosition) {
      return;
    }

    // Aplicar suavizado para evitar jitter
    const smoothedPosition = smoothPosition(
      lastPositionRef.current,
      newPosition,
      smoothFactorRef.current
    );

    lastPositionRef.current = smoothedPosition;
    setMustachePosition(smoothedPosition);
  }, [screenDimensions]);

  /**
   * Ajustar factor de suavizado dinámicamente
   */
  const setSmoothFactor = useCallback((factor) => {
    smoothFactorRef.current = Math.max(0.1, Math.min(1.0, factor));
  }, []);

  /**
   * Resetear posición
   */
  const resetPosition = useCallback(() => {
    lastPositionRef.current = null;
    setMustachePosition(null);
    setFaceDetected(false);
  }, []);

  return {
    faceDetected,
    mustachePosition,
    onFaceDetected,
    setSmoothFactor,
    resetPosition,
  };
};

/**
 * Hook para gestionar permisos de cámara
 */
export const useCameraPermissions = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState('checking');

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    try {
      const {Camera} = require('react-native-vision-camera');

      const cameraPermission = await Camera.getCameraPermissionStatus();

      if (cameraPermission === 'granted') {
        setHasPermission(true);
        setPermissionStatus('granted');
      } else if (cameraPermission === 'not-determined') {
        setPermissionStatus('not-determined');
      } else {
        setHasPermission(false);
        setPermissionStatus('denied');
      }
    } catch (error) {
      console.error('Error checking permissions:', error);
      setPermissionStatus('error');
    }
  };

  const requestPermission = async () => {
    try {
      const {Camera} = require('react-native-vision-camera');

      const permission = await Camera.requestCameraPermission();

      if (permission === 'granted') {
        setHasPermission(true);
        setPermissionStatus('granted');
        return true;
      } else {
        setHasPermission(false);
        setPermissionStatus('denied');
        return false;
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
      setPermissionStatus('error');
      return false;
    }
  };

  return {
    hasPermission,
    permissionStatus,
    requestPermission,
    checkPermissions,
  };
};
