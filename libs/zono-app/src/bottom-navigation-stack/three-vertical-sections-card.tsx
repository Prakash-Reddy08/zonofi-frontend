import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';

interface ThreeVerticalSectionsCardProps {
  firstSection: React.ReactNode;
  secondSection: React.ReactNode;
  thirdSection: React.ReactNode;
}

export const ThreeVerticalSectionsCard: React.FC<
  ThreeVerticalSectionsCardProps
> = ({ firstSection, secondSection, thirdSection }) => {
  return (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV12,
        globalStyles.borderRd8,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      {firstSection}
      <Divider
        style={{
          backgroundColor: 'rgba(223, 224, 224, 0.5)',
          height: 1,
          marginTop: 10,
        }}
      />
      {secondSection}
      <Divider
        style={{
          backgroundColor: 'rgba(223, 224, 224, 0.5)',
          height: 1,
          marginTop: 10,
        }}
      />
      {thirdSection}
    </View>
  );
};

interface HeaderWithSubProps {
  header: string;
  sub: string;
  subPositionEnd?: boolean;
}
const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  subPositionEnd = true,
}) => {
  return (
    <View
      style={{
        flexDirection: 'column',
        alignItems: subPositionEnd ? 'flex-end' : 'flex-start',
      }}
    >
      <Text
        style={[
          globalStyles.poppinMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mT2,
          {
            color: colors['lightTheme'].textPrimary,
          },
        ]}
      >
        {sub}
      </Text>
    </View>
  );
};
