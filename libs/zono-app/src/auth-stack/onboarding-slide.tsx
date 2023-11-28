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
      <View>
        <Text
          style={[
            globalStyles.poppinMedium20,
            globalStyles.mB20,
            {
              color: colors['lightTheme'].textPrimary,
              maxWidth: '85%',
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
