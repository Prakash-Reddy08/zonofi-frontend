import { useEffect, useState } from 'react';
import { Pressable, View, Animated, StyleSheet } from 'react-native';
import { colors } from '../styles';

const defaultStyles = {
  bgColor: colors['lightTheme'].transparentBlack,
  headColor: colors['lightTheme'].midnightBlue,
};

const activeStyles = {
  bgColor: colors['lightTheme'].vividBlue,
  headColor: colors['lightTheme'].white,
};

export const Switch = (props: { value: any; onValueChange: any }) => {
  const { value, onValueChange } = props;
  const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 19],
  });

  const toggleSwitch = () => {
    const newValue = !value;
    onValueChange(newValue);
  };

  const currentStyles = value ? activeStyles : defaultStyles;

  return (
    <Pressable
      onPress={toggleSwitch}
      style={[styles.pressable, { backgroundColor: currentStyles.bgColor }]}
    >
      <View style={styles.innerContainer}>
        <Animated.View
          style={{
            transform: [{ translateX }],
          }}
        >
          <View
            style={[styles.head, { backgroundColor: currentStyles.headColor }]}
          />
        </Animated.View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    width: 36,
    height: 20,
    borderRadius: 16,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    position: 'relative',
    borderRadius: 16,
  },
  head: {
    width: 15,
    height: 15,
    borderRadius: 100,
  },
});
