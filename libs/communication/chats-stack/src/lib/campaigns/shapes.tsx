import React, { useContext } from 'react';
import { TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { StylesObj } from './campaigns';
import { ThemeContext, colors } from '@zonofi/shared';
import { shapesData } from './shapesData';
import {View} from 'react-native'
import { SelectedSize } from './resize';

interface ShapesProps {
  setArrayObjectsLayer: React.Dispatch<React.SetStateAction<StylesObj[]>>;
  setSelectedObject: React.Dispatch<React.SetStateAction<StylesObj>>;
  setHistory: React.Dispatch<React.SetStateAction<StylesObj[][]>>;
  setindexHistory: React.Dispatch<React.SetStateAction<number>>;
  selectedSize: SelectedSize
}

export const Shapes: React.FC<ShapesProps> = ({
  setArrayObjectsLayer,
  setSelectedObject,
  setHistory,
  setindexHistory,
  selectedSize
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;


  const canvasWidth = selectedSize?.width;
  const canvasHeight = selectedSize?.height;

  const calculateImageWidth = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.3;
  };

  const calculateImageHeight = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.3;
  };
  const calculateX = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.14;
  };

  const calculateY = () => {
    return Math.min(canvasWidth, canvasHeight) * 0.14;
  };

  return (
    <View style={{ flex: 1 }}>
      <div style={styles.container1}>
        <p
          style={{
            ...styles.text,
            ...{
              color: theme.text.primary,
              lineHeight: 0,
              ...theme.fontConfig.semiBold,
              marginLeft: 10,
              fontSize: 18,
             
            },
          }}
        >
          Shapes
        </p>

        <ScrollView
          style={{ height: '21%', marginTop: -4 }}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={true}
        >
          {shapesData?.map((shape) => {
            return (
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  const idres = uuidv4();
                  const props = {
                    id: idres,
                    src: shape,
                    width: calculateImageWidth(),
                    height: calculateImageHeight(),
                    x: calculateX(),
                    y: calculateY(),
                    type: 'ShapeImage',
                  };

                  setArrayObjectsLayer((prevArray) => [
                    ...prevArray,
                    {
                      ...props,
                    },
                  ]);
                  setSelectedObject({
                    ...props,
                  });
                  setHistory((prevHistory) => [
                    ...prevHistory,
                    [
                      {
                        ...props,
                      },
                    ],
                  ]);
                  setindexHistory((prevIndex) => prevIndex + 1);
                }}
              >
                <Image
                  source={{ uri: shape }}
                  style={{ width: '100%', height: '73%' }}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </div>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: 10,
    width: '100%',
    paddingLeft: 6,
  },
  container1: {
    width: 268,
  },
  button: {
    width: 72.5,
    height: 100,
    marginLeft: 9.5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
  },
});

export default Shapes;
