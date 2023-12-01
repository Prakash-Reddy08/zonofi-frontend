import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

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
        globalStyles.mB60,
        globalStyles.flexColAlCenterJcSpaceBetn,
      ]}
    >
      <View />
      {image}
      <View style={{ flexDirection: 'row' }}>
        <Text
          style={[
            globalStyles.poppinMedium20,
            globalStyles.mB160,
            {
              color: colors['lightTheme'].textPrimary,
              flexShrink: 1,
              flexWrap: 'wrap',
            },
            globalStyles.textAlignCenter,
          ]}
        >
          {heading}
        </Text>
      </View>
    </View>
  );
};
