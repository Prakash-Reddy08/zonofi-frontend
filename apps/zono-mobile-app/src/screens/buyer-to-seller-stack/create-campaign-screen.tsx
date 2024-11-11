import { Image, View } from 'react-native';
import { BuyerToSellerStackNavProps } from '../../navigation';
import {
  Divider,
  PNGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  AnimatedTextInput,
  AnimatedTextInputRef,
  InputKeyboardType,
  SVGS,
  GradientButton,
} from '@zonofi/zono-app';
import { useRef } from 'react';

const IMAGE_SIZE = 198;
export const CreateCampaignScreen: React.FC<
  BuyerToSellerStackNavProps<'CreateCampaignScreen'>
> = ({ navigation, route }) => {
  const inputRef = useRef<AnimatedTextInputRef>();
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TopHeader
        headerText={Strings.CREATE_CAMPAIGN}
        onCrossPress={handleGoBack}
        containerStyles={[globalStyles.mB10]}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />

      <View style={[globalStyles.alCentJcCenter]}>
        <Image
          source={PNGS.CampaignAnnouncement}
          style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
        />

        <Text
          style={[
            globalStyles.ttHovesBold24,
            globalStyles.textAlignCenter,
            globalStyles.mT16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.START_WITH_CAMPAIGN}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.textAlignCenter,
            globalStyles.mT10,
            globalStyles.mB40,
            { color: colors['lightTheme'].red70Opacity, lineHeight: 20 },
          ]}
        >
          {Strings.REGISTER_AS_SELLER_WITH_GSTIN}
        </Text>
      </View>

      <View style={[globalStyles.mH32]}>
        <AnimatedTextInput
          //@ts-ignore
          ref={inputRef}
          editable={true}
          value={''}
          label={` GSTIN `}
          onChangeText={(text) => {}}
          textInputheight={47}
          containerStyle={[globalStyles.width100, globalStyles.height47]}
          keyboardType={InputKeyboardType.TEXT}
          labelText={globalStyles.ttHovesMedium15.fontFamily}
          bordercolor={colors['lightTheme'].textSecondary}
          labeltextColor={colors['lightTheme'].textSecondary}
          textFontStyle={globalStyles.ttHovesMedium16}
          autofocus={false}
          requireCount
          maxLength={15}
        />

        <View
          style={[
            globalStyles.borderWidth1,
            globalStyles.p8,
            globalStyles.borderRd6,
            globalStyles.flexRowAlCenter,
            globalStyles.mT16,
            {
              borderColor: colors['lightTheme'].powderBlue,
              backgroundColor: colors['lightTheme'].lightIceBlue,
            },
          ]}
        >
          <SVGS.InfoIconBlue width={22} height={22} />
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mL8,
              { color: colors['lightTheme'].royalBlue },
            ]}
          >
            {Strings.USE_GSTIN_TO_FETCH_INFORMATION}
          </Text>
        </View>
      </View>
      <View
        style={[
          globalStyles.m16,
          globalStyles.flex1,
          globalStyles.justifyContentFlexEnd,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={'Validate GSTIN'}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};
