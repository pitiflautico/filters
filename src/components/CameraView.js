/**
 * CameraView.js
 *
 * Componente principal de cámara que integra VisionCamera,
 * detección facial y overlay de filtros.
 */

import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import {Camera, useCameraDevice, useFrameProcessor} from 'react-native-vision-camera';
import {useFaceDetection, useCameraPermissions} from '../hooks/useFaceDetection';
import FaceOverlay from './FaceOverlay';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const CameraView = () => {
  // Permisos de cámara
  const {hasPermission, permissionStatus, requestPermission} =
    useCameraPermissions();

  // Dispositivo de cámara (frontal por defecto para selfies)
  const device = useCameraDevice('front');

  // Detección facial
  const {faceDetected, mustachePosition, onFaceDetected} = useFaceDetection({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  });

  // Estado de carga
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Frame Processor para detección facial
   * Se ejecuta en cada frame capturado
   */
  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';

    try {
      // Aquí se integraría vision-camera-face-detector
      // Por ahora, simulamos la detección
      // En producción, usar: const faces = detectFaces(frame);

      // Ejemplo de datos simulados para testing sin device físico:
      /*
      runOnJS(onFaceDetected)({
        faceDetected: true,
        landmarks: {
          nose: {x: SCREEN_WIDTH / 2, y: SCREEN_HEIGHT / 2},
          upperLip: {x: SCREEN_WIDTH / 2, y: SCREEN_HEIGHT / 2 + 20},
          leftMouth: {x: SCREEN_WIDTH / 2 - 40, y: SCREEN_HEIGHT / 2 + 25},
          rightMouth: {x: SCREEN_WIDTH / 2 + 40, y: SCREEN_HEIGHT / 2 + 25},
        },
      });
      */
    } catch (error) {
      console.error('Frame processor error:', error);
    }
  }, []);

  /**
   * Solicitar permisos al montar
   */
  useEffect(() => {
    if (permissionStatus === 'not-determined') {
      requestPermission();
    }
    setIsLoading(false);
  }, [permissionStatus]);

  /**
   * Renderizar pantallas de error/carga
   */
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF6B9D" />
        <Text style={styles.loadingText}>Cargando cámara...</Text>
      </View>
    );
  }

  if (!hasPermission) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionText}>
          Necesitamos acceso a la cámara para usar filtros AR
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Otorgar Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          No se encontró ninguna cámara en el dispositivo
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Cámara */}
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        frameProcessor={frameProcessor}
        frameProcessorFps={5}
      />

      {/* Overlay del bigote */}
      <FaceOverlay position={mustachePosition} visible={faceDetected} />

      {/* Indicador de detección */}
      <View style={styles.statusIndicator}>
        <View
          style={[
            styles.indicator,
            {backgroundColor: faceDetected ? '#4CAF50' : '#FF5252'},
          ]}
        />
        <Text style={styles.statusText}>
          {faceDetected ? 'Cara detectada' : 'Buscando cara...'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 20,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
  },
  permissionText: {
    fontSize: 18,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    color: '#FF5252',
    textAlign: 'center',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#FF6B9D',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusIndicator: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CameraView;
