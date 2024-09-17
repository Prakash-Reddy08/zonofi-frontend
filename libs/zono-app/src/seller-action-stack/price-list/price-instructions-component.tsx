import { useCallback, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedTextInput,
  AnimatedTextInputRef,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  SVGS,
  Switch,
  Text,
} from '@zonofi/zono-app';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import Icon from 'react-native-easy-icon';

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

  const [date, setDate] = useState(undefined);
  const [open, setOpen] = useState(false);

  const onDismissSingle = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const onConfirmSingle = useCallback(
    (params: { date: Date }) => {
      setOpen(false);
      setDate(params.date);
    },
    [setOpen, setDate]
  );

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
          globalStyles.p14,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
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

        {isEnabled && (
          <View
            style={[
              globalStyles.mT16,
              globalStyles.borderWidth1,
              globalStyles.borderRd8,
              globalStyles.flexRow,
              { borderColor: colors['lightTheme'].textSecondary },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.pV16,
                globalStyles.pH12,
                globalStyles.flexRowAlCenterJcSpaceBetn,
                { width: ACTUAL_WIDTH * 0.28 },
              ]}
              onPress={() => setOpen(true)}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {'Date'}
              </Text>
              <Icon
                type={'antdesign'}
                name={'caretdown'}
                size={10}
                color={colors['lightTheme'].secondaryBlack}
              />
            </TouchableOpacity>
            <View
              style={[
                globalStyles.pV16,
                globalStyles.width1,
                {
                  backgroundColor: colors['lightTheme'].textSecondary,
                },
              ]}
            />

            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pL4,
                globalStyles.pR12,
                { width: ACTUAL_WIDTH * 0.56 },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {`  ${Strings.X.replace(
                  'X',
                  `${moment(date).format('DD MMMM YYYY')}`
                )}`}
              </Text>
              <SVGS.CalendarIcon />
            </View>
          </View>
        )}
      </View>

      <GradientButton
        onPress={onSendPriceList}
        text={Strings.SEND_PRICE_LIST}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        disabled={false}
        isLoading={false}
      />

      <DatePickerModal
        locale="en"
        mode="single"
        visible={open}
        onDismiss={onDismissSingle}
        date={date}
        onConfirm={onConfirmSingle}
        saveLabel="apply"
      />
    </View>
  );
};
