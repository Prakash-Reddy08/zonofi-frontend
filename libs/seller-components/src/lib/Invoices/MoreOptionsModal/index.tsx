import React from 'react';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import { STRINGS } from '../strings';
import { Box, SvgIconProps } from '@mui/material';
import { InvoicesMoreOptions } from '../types/enum';

interface MoreOptionsItems {
  icon: JSX.Element;
  text: InvoicesMoreOptions;
  action: () => void;
}

interface MoreOptionsModal {
  moreOptionsArray: MoreOptionsItems[];
}

const MoreOptionsModal: React.FC<MoreOptionsModal> = ({ moreOptionsArray }) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        height: 120,
        width: 190,
        backgroundColor: Colors.zonoMidnightSkyBackground,
        padding: 12,
        borderRadius: 10,
      }}
    >
      <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: Colors.zonoDarkGrey,
          marginBottom: 15,
        }}
      >
        {STRINGS.MORE_OPTIONS}
      </Text>

      {moreOptionsArray.map((value) => {
        return (
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 15,
            }}
            onPress={value.action}
          >
            <View>{value.icon}</View>

            <Text
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: Colors.zonoWhite,
              }}
            >
              {value.text}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default MoreOptionsModal;
