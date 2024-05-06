import React, { useState, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  ThemeContext,
  colors,
  SHARED_SVGS,
  Button,
  fontConfig,
} from '@zonofi/shared';
import { reSizeList } from './textStyles';
import { Hoverable } from 'react-native-web-hover';
import { StylesObj } from './campaigns';

export interface SelectedSize {
  height: number;
  width: number;
  percentage: number;
}

interface ResizeProps {
  selectedSize: SelectedSize;
  setSelectedSize: React.Dispatch<React.SetStateAction<SelectedSize>>;
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  arrayObjectsLayer: StylesObj[];
}

interface ResizeElement {
  id: string;
  type: string;
  width: number;
  height: number;
  percentage: number;
  icon: any;
}

export const Resize: React.FC<ResizeProps> = ({
  selectedSize,
  setSelectedSize,
  setArrayObjectsLayer,
  arrayObjectsLayer,
}) => {
  const [width, setWidth] = useState<number>();
  const [height, setHeight] = useState<number>();
  const [selectedId, setSelectedId] = useState<string>();
  const theme = useContext(ThemeContext).theme;

  const fontStyles = {
    color: theme.text.primary,
    fontFamily: theme.fontConfig.regular.fontFamily,
  };

  React.useEffect(() => {
    setWidth(selectedSize?.width);
    setHeight(selectedSize?.height);
  }, [selectedSize]);

  React.useEffect(() => {
    const selectedObj = reSizeList?.find((x) => x?.id === selectedId);
    if (selectedObj?.height) {
      const oldCanvasWidth = selectedSize.width;
      const oldCanvasHeight = selectedSize.height;
      const newCanvasWidth = selectedObj?.width;
      const newCanvasHeight = selectedObj.height;
      const scaleFactorWidth = newCanvasWidth / oldCanvasWidth;
      const scaleFactorHeight = newCanvasHeight / oldCanvasHeight;
      const newArrayObjectsLayer = arrayObjectsLayer?.map((element) => {
        const updatedWidth = element.width * scaleFactorWidth;
        const updatedHeight = element.height * scaleFactorHeight;
        const updatedX = element.x * scaleFactorWidth;
        const updatedY = element.y * scaleFactorHeight;
        const updatedFontSize =
          element.fontSize * scaleFactorWidth;
        return {
          ...element,
          width: updatedWidth,
          height: updatedHeight,
          x: updatedX,
          y: updatedY,
          fontSize: updatedFontSize,
        };
      });
      setArrayObjectsLayer(newArrayObjectsLayer);

      setSelectedSize({
        height: selectedObj?.height,
        width: selectedObj?.width,
        percentage: selectedObj?.percentage,
      });
    }
  }, [selectedId]);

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

  const renderResizeElement = (data: ResizeElement) => {
    const styles_ = { maxHeight: 16, marginTop: 16 };

    return (
      <Hoverable>
        {({ hovered }) => (
          <div
            style={{
              ...styles.reSizeElement,
              backgroundColor: hovered ? '#eff1f3' : 'transparent',
              border: data?.id === selectedId ? '1.5px solid #7fa5e0' : 'none',
              borderRadius: data?.id === selectedId ? 3 : 0,
              height: data?.id === selectedId ? 35.5 : 38.5,
              width: data?.id === selectedId ? 231 : 234,
            }}
            onClick={() => {
              setSelectedId(data?.id);
            }}
          >
            <div style={styles.flexRow}>
              <img
                src={data?.icon}
                alt=""
                style={{
                  marginRight: 4,
                  ...(data?.type === 'Default' ? styles_ : {}),
                }}
              />
              <p
                style={{
                  ...fontStyles,
                  ...styles.inputLabel,
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {data?.type}
              </p>
            </div>
            <p
              style={{
                ...fontStyles,
                ...styles.inputLabel,
                fontWeight: 500,
                fontSize: 14,
              }}
            >{`${data?.width} x ${data?.height}px`}</p>
          </div>
        )}
      </Hoverable>
    );
  };

  return (
    <View style={styles.container}>
      {renderInputItem('Width (px)', width, setWidth)}
      {renderInputItem('Height (px)', height, setHeight)}
      <div style={styles.button}>
        <Button
          variant={'gradient'}
          text={'Resize'}
          onPress={() => {
            setSelectedSize({ ...selectedSize, height, width });
          }}
          disabled={false}
          style={styles.buttonContainer2}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        />
      </div>
      <div style={styles.flexColumn}>
        {reSizeList?.map((data: ResizeElement) => renderResizeElement(data))}
      </div>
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
    display: 'flex',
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
  reSizeElement: {
    paddingLeft: 8,
    paddingRight: 8,
    height: 38.5,
    width: 234,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
