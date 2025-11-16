/**
 * FaceOverlay.js
 *
 * Componente que renderiza el bigote sobre la cara detectada.
 * Utiliza React Native Image con transformaciones para posición,
 * escala y rotación en tiempo real.
 */

import React from 'react';
import {Image, StyleSheet, View} from 'react-native';

/**
 * Componente de overlay para renderizar el bigote
 * @param {Object} props - {position, visible}
 */
const FaceOverlay = ({position, visible = true}) => {
  if (!visible || !position) {
    return null;
  }

  const {x, y, scale, rotation} = position;

  // Calcular dimensiones del bigote
  // Aspect ratio del bigote es aproximadamente 2.5:1 (ancho:alto)
  const mustacheWidth = scale;
  const mustacheHeight = scale * 0.4;

  return (
    <View style={styles.container} pointerEvents="none">
      <Image
        source={require('../../assets/overlays/mustache.png')}
        style={[
          styles.mustache,
          {
            left: x - mustacheWidth / 2,
            top: y - mustacheHeight / 2,
            width: mustacheWidth,
            height: mustacheHeight,
            transform: [{rotate: `${rotation}deg`}],
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  mustache: {
    position: 'absolute',
  },
});

export default FaceOverlay;
