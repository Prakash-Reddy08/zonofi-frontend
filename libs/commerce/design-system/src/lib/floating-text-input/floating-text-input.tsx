import _ from 'lodash';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

interface FloatingTextInputProps {
  title: string;
  value: string;
  onChangeText: (text: string) => void;
  containerStyle?: any,
  textInputStyles?: any,
  placeholderTextstyle?: any,
  label: string,
}

export const FloatingTextInput: React.FC<FloatingTextInputProps> = ({
  title,
  value,
  onChangeText,
  containerStyle,
  textInputStyles,
  placeholderTextstyle,
  label,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const placeholderScale = useRef(new Animated.Value(value ? 0.8 : 1)).current;
  
  const handleFocus = () => setIsFocused(true);

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(placeholderScale, {
        toValue: 1,
        duration: 200,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleInputChange = (text: string) => {
    onChangeText(text);
    if (!isFocused && !text) {
      Animated.timing(placeholderScale, {
        toValue: 1,
        duration: 200,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(placeholderScale, {
        toValue: 0.8,
        duration: 200,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start();
    }
  };

  const placeholderScaleStyle = {
    transform: [{ scale: placeholderScale }],
    marginleft: 10,
  };

  return (
    <View style={styles.container}>
      {!_.isUndefined(label)  && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, containerStyle]}>
        <Animated.Text
          style={[
            styles.placeholder, 
            placeholderScaleStyle, 
            placeholderTextstyle
          ]}
        >
          {title}
        </Animated.Text>
        <TextInput
          ref={inputRef}
          style={[styles.input, textInputStyles]}
          value={value}
          onChangeText={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#9295A5',
  },
  inputContainer: {
    position: 'relative',
    width: '100%',
    borderWidth: 0.5,
    borderColor: '#34353E',
    borderRadius: 3,
    borderStyle: 'solid',
  },
  input: {
    height: 40,
    color: "#ffffff",
    backgroundColor: 'transperent',
    paddingHorizontal: 10,
    fontSize: 16,
  },
  placeholder: {
    position: 'absolute',
    left: 10,
    top: 13,
    fontSize: 16,
    color: '#9295A5',
  },
});

export default FloatingTextInput;
