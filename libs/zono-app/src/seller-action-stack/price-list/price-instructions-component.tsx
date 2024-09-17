import { useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedTextInput,
  AnimatedTextInputRef,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Switch,
  Text,
} from '@zonofi/zono-app';

interface PriceInstructionComponentProps {
  onSelectInstruction: () => void;
  inputValue: string;
  onChangeText: (text: string) => void;
  isEnabled: boolean;
  onValueChange: (value: boolean) => void;
  onSendPriceList: () => void;
}

export const PriceInstructionComponent: React.FC<
  PriceInstructionComponentProps
> = ({
  onSelectInstruction,
  inputValue,
  onChangeText,
  isEnabled,
  onValueChange,
  onSendPriceList,
}) => {
  const inputRef = useRef<AnimatedTextInputRef>(null);

  return (
    <View style={[globalStyles.p16]}>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB10]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {'Instructions to the Buyer'}
        </Text>

        <TouchableOpacity activeOpacity={0.7} onPress={onSelectInstruction}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {'Select Instructions'}
          </Text>
        </TouchableOpacity>
      </View>

      <AnimatedTextInput
        ref={inputRef}
        value={inputValue}
        label={` Enter instructions `}
        onChangeText={(text) => {
          onChangeText(text);
        }}
        containerStyle={[
          globalStyles.width100,
          globalStyles.mB4,
          globalStyles.alignSelfCenter,
          globalStyles.height155,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        textInputheight={155}
        multiline={true}
        labelText={globalStyles.ttHovesMedium14.fontFamily}
        bordercolor={colors['lightTheme'].textSecondary}
        labeltextColor={colors['lightTheme'].ashGray}
        textFontStyle={globalStyles.ttHovesMedium16}
      />

      <View
        style={[
          globalStyles.borderRd12,
          globalStyles.mT14,
          globalStyles.mB24,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.p14]}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].secondaryBlack,
                maxWidth: ACTUAL_WIDTH * 0.7,
              },
            ]}
          >
            {`Select this if you want to`}
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >{` set an expiry date `}</Text>
            {`for the exclusive prices.`}
          </Text>

          <Switch value={isEnabled} onValueChange={onValueChange} />
        </View>
      </View>
      <GradientButton
        onPress={onSendPriceList}
        text={Strings.SEND_PRICE_LIST}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        disabled={false}
        isLoading={false}
      />
    </View>
  );
};
