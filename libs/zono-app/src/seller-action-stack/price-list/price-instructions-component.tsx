import { TouchableOpacity, View } from 'react-native';
import { getShowLoader, useAppSelector } from '@zonofi/seller-rtk-store';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { isUndefined } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { AnimatedTextInput, GradientButton, Switch, Text } from '../../common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { SVGS } from '../../assets';
import { useRef } from 'react';
import { AnimatedTextInputRef } from '../../types';

interface PriceInstructionComponentProps {
  onSelectInstruction: () => void;
  inputValue: string;
  onChangeText: (text: string) => void;
  onSendPriceList: () => void;
  isEnabled: boolean;
  onValueChange: () => void;
  onDatePress: () => void;
  date: Date | undefined;
  onDismissSingle: () => void;
  onConfirmSingle: (params: any) => void;
  visible: boolean;
}

export const PriceInstructionComponent: React.FC<
  PriceInstructionComponentProps
> = ({
  onSelectInstruction,
  inputValue,
  onChangeText,
  onSendPriceList,
  isEnabled,
  onValueChange,
  onDatePress,
  date,
  onDismissSingle,
  onConfirmSingle,
  visible: open,
}) => {
  const showLoader = useAppSelector(getShowLoader);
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
          {Strings.INSTRUCTIONS_TO_BUYER}
        </Text>

        <TouchableOpacity activeOpacity={0.7} onPress={onSelectInstruction}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.SELECT_INSTRUCTIONS}
          </Text>
        </TouchableOpacity>
      </View>

      <AnimatedTextInput
        ref={inputRef}
        value={inputValue}
        label={` ${Strings.ENTER_INSTRUCTIONS} `}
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
        autofocus={false}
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
            {Strings.SELECT_THIS_PRODUCT}
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >{` ${Strings.SET_EXPIRY_DATE} `}</Text>
            {Strings.EXCLUSIVE_PRICES}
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
              onPress={onDatePress}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {Strings.DATE}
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
                  isUndefined(date) && globalStyles.mL6,
                  {
                    color: !isUndefined(date)
                      ? colors['lightTheme'].secondaryBlack
                      : colors['lightTheme'].textSecondaryGRey,
                  },
                ]}
              >
                {!isUndefined(date)
                  ? `  ${Strings.X.replace(
                      'X',
                      `${moment(date).format('DD MMMM YYYY')}`
                    )}`
                  : Strings.DATE_MONTH_FORMAT}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                onPress={onDatePress}
              >
                <SVGS.CalendarIcon />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <GradientButton
        onPress={onSendPriceList}
        text={Strings.SEND_PRICE_LIST}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        disabled={false}
        isLoading={showLoader}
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
