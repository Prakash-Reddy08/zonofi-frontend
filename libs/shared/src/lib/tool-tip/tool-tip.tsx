import React from 'react';
import { Tooltip as MUIToolTip } from '@mui/material';
import { View, Image } from 'react-native';

interface TooltipProps {
  title: string;
  bgColor: string;
  image: string;
  textColor: string;
  text: string;
  width?: any;
  justifyContent?: string;
  showImage?: boolean;
  textFontFamily?: string;
  textFontSize?: string;
  textFontWeight?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  title,
  bgColor,
  image,
  textColor,
  text,
  width,
  justifyContent,
  showImage = true,
  textFontFamily,
  textFontSize,
  textFontWeight,
}) => {
  return (
    <MUIToolTip title={title} placement="bottom" arrow={true}>
      <div
        style={{
          backgroundColor: bgColor,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: justifyContent ? justifyContent : 'center',
          borderRadius: 4,
          paddingRight: 3,
          paddingLeft: 3,
          paddingTop: 2,
          paddingBottom: 2,
          width: width ? width : '5vw',
        }}
      >
        {showImage ? (
          <View style={{ marginRight: 2 }}>
            <Image source={{ uri: image }} style={{ height: 16, width: 16 }} />
          </View>
        ) : null}
        <p
          style={{
            fontFamily: textFontFamily ? textFontFamily : 'sans-serif',
            fontSize: textFontSize ? textFontSize : 10,
            fontWeight: textFontWeight ? textFontWeight : '600',
            color: textColor,
            margin: 0,
            padding: 0,
          }}
        >
          {text}
        </p>
      </div>
    </MUIToolTip>
  );
};
