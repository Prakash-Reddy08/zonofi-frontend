import React from 'react';
import { Tooltip as MUIToolTip } from '@mui/material';
import { View, Image } from 'react-native';


interface TooltipProps {
  title: string;
  bgColor: string;
  image: string;
  textColor: string;
  text: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  title,
  bgColor,
  image,
  textColor,
  text
}) => {
  return (
    <MUIToolTip title={title} placement="bottom" arrow={true}>
      <View
        style={{
          backgroundColor: bgColor,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          paddingHorizontal: 3,
          paddingVertical: 2,
          width: '5vw',
        }}
      >
        {
          <View style={{ marginRight: 2 }}>
            <Image
              source={{ uri: image }}
              style={{ height: 16, width: 16 }}
            />
          </View>
        }
        <p
          style={{
            fontFamily: 'sans-serif',
            fontSize: 10,
            fontWeight: '600',
            color: textColor,
            margin: 0,
            padding: 0,
          }}
        >
          {text}
        </p>
      </View>
    </MUIToolTip>
  );
};
