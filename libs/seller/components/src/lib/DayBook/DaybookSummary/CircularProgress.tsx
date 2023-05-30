// source: https://medium.com/@0saurabhgour/react-native-percentage-based-progress-circle-no-external-library-e25b43e83888

import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors } from '../colors';
import { ThemeContext } from '@zonofi/shared';
/**
 * Override styles that get passed from props
 **/
const propStyle = (percent, base_degrees) => {
  const rotateBy = base_degrees + percent * 3.6;
  return {
    transform: [{ rotateZ: `${rotateBy}deg` }],
  };
};

const renderThirdLayer = (percent) => {
  if (percent > 50) {
    /**
     * Third layer circle default is 45 degrees, so by default it occupies the right half semicircle.
     * Since first 50 percent is already taken care  by second layer circle, hence we subtract it
     * before passing to the propStyle function
     **/
    return (
      <View style={[styles.secondProgressLayer, propStyle(percent - 50, 45)]} />
    );
  } else {
    return <View style={styles.offsetLayer} />;
  }
};

export const CircularProgress = ({ percent }) => {
  let firstProgressLayerStyle;
  if (percent > 50) {
    firstProgressLayerStyle = propStyle(50, -135);
  } else {
    firstProgressLayerStyle = propStyle(percent, -135);
  }

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={styles.container}>
      <View style={[styles.firstProgressLayer, firstProgressLayerStyle]} />
      {renderThirdLayer(percent)}
      <Text
        style={[
          styles.display,
          {
            color: theme.text.primary,
          },
        ]}
      >
        {percent}
        <Text
          style={[
            styles.percent,
            {
              color: theme.text.primary,
            },
          ]}
        >
          %
        </Text>
      </Text>
      <Text
        style={[
          styles.completed,
          {
            color: theme.text.primary,
          },
        ]}
      >
        Completed
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 155,
    height: 155,
    borderWidth: 5,
    borderRadius: 100,
    borderColor: Colors.zonoDarkGrey,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstProgressLayer: {
    width: 155,
    height: 155,
    borderWidth: 5,
    borderRadius: 100,
    position: 'absolute',
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: Colors.emerald,
    borderTopColor: Colors.emerald,
    transform: [{ rotateZ: '-135deg' }],
  },
  secondProgressLayer: {
    width: 155,
    height: 155,
    position: 'absolute',
    borderWidth: 5,
    borderRadius: 100,
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: Colors.emerald,
    borderTopColor: Colors.emerald,
    transform: [{ rotateZ: '45deg' }],
  },
  offsetLayer: {
    width: 155,
    height: 155,
    position: 'absolute',
    borderWidth: 5,
    borderRadius: 100,
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: Colors.zonoDarkGrey,
    borderTopColor: Colors.zonoDarkGrey,
    transform: [{ rotateZ: '-135deg' }],
  },
  display: {
    fontSize: 43,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  percent: {
    fontSize: 28,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  completed: {
    fontSize: 17,
    fontFamily: 'Fira Sans',
    fontWeight: '400',
  },
});

export default CircularProgress;
