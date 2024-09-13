import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

interface OnboardingSlideProps {
  image: JSX.Element;
  heading: string;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  image,
  heading,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mT20,
        globalStyles.mB100,
        globalStyles.flexColAlCenterJcFlexEnd,
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColAlCenterJcFlexEnd,
          globalStyles.mB10,
        ]}
      >
        {image}
      </View>
      <View style={{ flexDirection: 'row' }}>
        <Text
          style={[
            globalStyles.ttHovesMedium20,
            globalStyles.flexWrap,
            globalStyles.flexShrink1,
            globalStyles.textAlignCenter,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {heading}
        </Text>
      </View>
    </View>
  );
};
