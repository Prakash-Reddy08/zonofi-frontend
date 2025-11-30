import React from 'react';
import { Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import { TouchableOpacity, View } from 'react-native';

interface ModalHeaderWithClose {
  title: string;
  subTitle: string;
  handleClose: () => void;
}

export const ModalHeaderWithClose: React.FC<ModalHeaderWithClose> = ({
  title,
  subTitle,
  handleClose,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB16]}>
      <View>
        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            { color: colors['lightTheme'].jetBlack },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].textFive },
          ]}
        >
          {subTitle}
        </Text>
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.p6,
          globalStyles.borderRd100,
          { backgroundColor: colors['lightTheme'].mistGray },
        ]}
        onPress={handleClose}
      >
        <SVGS.CrossBlack width={16} height={16} />
      </TouchableOpacity>
    </View>
  );
};
