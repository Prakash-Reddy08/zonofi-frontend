import { View } from 'react-native';
import { Image } from 'react-native';
import { colors, globalStyles } from '../styles';
import { PNGS } from '../assets';
import { GradientButton, Text } from '../common';
import { Strings } from '../constants';

const WIDTH = 282;
const HEIGHT = 211;

interface AccessContactsComponentProps {
  onContinuePress: () => void;
}

export const AccessContactsComponent: React.FC<
  AccessContactsComponentProps
> = ({ onContinuePress }) => {
  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.alCentJcCenter,
          globalStyles.mTMinus30,
        ]}
      >
        <Image
          //@ts-ignore
          source={PNGS.PhoneBook}
          style={{ width: WIDTH, height: HEIGHT }}
        />

        <Text
          style={[
            globalStyles.ttHovesDemiBold24,
            globalStyles.mT32,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.ACCESS_TO_CONTACTS}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.mT16,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].davysGrey, lineHeight: 18 },
          ]}
        >
          {Strings.ACCESS_TO_PHONE_CONTACTS}
        </Text>
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom20,
        ]}
      >
        <GradientButton
          onPress={onContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </>
  );
};
