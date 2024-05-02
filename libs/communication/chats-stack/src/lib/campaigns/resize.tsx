import React, { useState, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemeContext, colors, SHARED_SVGS, Button, fontConfig } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';

interface SelectedSize {
  height: number;
  width: number;
}

interface ResizeProps {
  selectedSize: SelectedSize;
}

export const Resize: React.FC<ResizeProps> = ({ selectedSize }) => {
  const [width, setWidth] = useState<number>();
  const [height, setHeight] = useState<number>();
  const [canvasSize, setCanvasSize] = useState<SelectedSize>(selectedSize);
  const theme = useContext(ThemeContext).theme;

  const fontStyles = {
    color: theme.text.primary,
    fontFamily: theme.fontConfig.regular.fontFamily,
  };

  React.useEffect(() => {
    setWidth(selectedSize?.width);
    setHeight(selectedSize?.height);
  }, []);

  const renderInputItem = (
    label: string,
    value: number,
    onChange: React.Dispatch<React.SetStateAction<number>>
  ) => {
    return (
      <div style={styles.inputContainer}>
        <label style={{ ...styles.inputLabel, ...fontStyles, fontWeight: 500 }}>
          {label}
        </label>

        <div style={styles.flexRow}>
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(parseInt(e.target.value))}
            style={{ ...fontStyles, ...styles.textInputStyle }}
          />
        </div>
      </div>
    );
  };

  return (
    <View style={styles.container}>
      {renderInputItem('Width (px)', width, setWidth)}
      {renderInputItem('Height (px)', height, setHeight)}
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={'Resize'}
          onPress={() =>  {}}
          disabled={false}
          style={styles.buttonContainer2}
          gradientColors={
           Object.values(theme.gradientButton)

          }
          textStyle={[
            styles.buttonText,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  inputContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  textInputStyle: {
    height: 30,
    width: 132,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#c8cbcc',
    borderRadius: 3,
  },
  flexRow: {
    display: 'flex',
  },
  flexColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  inputLabel: {
    fontSize: 16,
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 15.5,
    width: 30,
    backgroundColor: '#F6F7F9',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#c8cbcc',
  },
  button: {
    height: 50,
    width: '100%',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer2: {
    borderRadius: 4,
    maxHeight: 40,
    height: 32,
    width: 250,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    textAlign: 'center',
  },
});
