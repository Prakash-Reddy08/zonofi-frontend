import { Ref, forwardRef, useMemo, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  AnimatedTextInput,
  AnimatedTextInputRef,
  BottomSheetModalWrapper,
  colors,
  Divider,
  globalStyles,
  GradientButton,
  MODAL_TYPES,
  Strings,
  Switch,
  Text,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isEmpty } from 'lodash';

interface PriceListConfigModalProps {
  onBackdropPress: () => void;
  onChangeText: (text: string) => void;
  onValueChange: () => void;
  isEnabled: boolean;
  onSendPriceList: () => void;
  inputValue: string;
  onClose: () => void;
  onSelectInstruction: () => void;
  modalType: string;
  onDone: (item: InstructionsOptions) => void;
}
interface InstructionsOptions {
  value: number;
  label: string;
}

const instructionsOptions: InstructionsOptions[] = [
  {
    value: 0,
    label:
      'Additional logistics charges may apply depending on your location, oversized or delicate items and if any expedited shipping.',
  },
  {
    value: 1,
    label: 'Payment is due within 3 days after delivery is completed.',
  },
  {
    value: 2,
    label:
      'A processing fee may apply depending on your chosen payment method.',
  },
  {
    value: 3,
    label:
      'Partial payments are not accepted; full payment is due as per the invoice.',
  },
  {
    value: 4,
    label: 'Cash on Delivery (COD) is available for all orders.',
  },
  {
    value: 5,
    label:
      'Please note: A handling fee will be added to your total for special packaging requirements.',
  },
  {
    value: 6,
    label:
      'Labor charges will be added to your total and must be paid by the customer.',
  },
  {
    value: 7,
    label:
      'Be aware: Customs duties and import taxes may apply and are the customer’s responsibility.',
  },
  {
    value: 8,
    label:
      'Products are frazzle, seasonal products, store in clod storage immediately after delivery, Priceable',
  },
  {
    value: 9,
    label: 'Custom Instruction',
  },
];

export const PriceListConfigModal = forwardRef(
  (props: PriceListConfigModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      isEnabled,
      onChangeText,
      onValueChange,
      onSendPriceList,
      inputValue,
      onClose,
      onSelectInstruction,
      modalType,
      onDone,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const inputRef = useRef<AnimatedTextInputRef>(null);
    const sendPricePoints = useMemo(() => ['54%'], []);
    const instructionPoints = useMemo(() => ['94%'], []);

    const [selectedItem, setSelectedItem] = useState<InstructionsOptions>();

    const InstructionComp = ({ item, index }) => {
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.mH16,
            index === 0 && globalStyles.borderRdTop12,
            index === instructionsOptions.length - 1 &&
              globalStyles.borderRdBottom12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          onPress={() => setSelectedItem(item)}
        >
          <View
            style={[
              globalStyles.flexRow,
              globalStyles.pV16,
              globalStyles.pL16,
              { paddingRight: 40 },
            ]}
          >
            <View
              style={[
                globalStyles.height20,
                globalStyles.borderRd100,
                globalStyles.borderWidth1plus,
                globalStyles.alCentJcCenter,
                {
                  width: 20,
                  borderColor:
                    selectedItem?.value === item?.value
                      ? colors['lightTheme'].secondaryBlack
                      : colors['lightTheme'].textSecondaryGRey,
                },
              ]}
            >
              {selectedItem?.value === item?.value && (
                <View
                  style={[
                    globalStyles.borderRd100,
                    {
                      height: 13,
                      width: 13,
                      backgroundColor: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                />
              )}
            </View>
            <Text
              style={[
                globalStyles.mL8,
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item.label}
            </Text>
          </View>
          {index !== instructionsOptions.length - 1 && (
            <Divider
              style={[
                globalStyles.divider,
                { backgroundColor: colors['lightTheme'].cloudedPearl },
              ]}
            />
          )}
        </TouchableOpacity>
      );
    };
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={
          modalType === MODAL_TYPES.SEND_PRICE
            ? sendPricePoints
            : instructionPoints
        }
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlStartJcSpaceBetn,
              globalStyles.pH20,
              globalStyles.pT16,
              globalStyles.pB20,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {modalType === MODAL_TYPES.SEND_PRICE
                  ? Strings.CLOSE
                  : Strings.BACK}
              </Text>
            </TouchableOpacity>

            <View style={[globalStyles.centerItem, globalStyles.posBottom20]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {modalType === MODAL_TYPES.SEND_PRICE
                  ? 'Optional settings'
                  : 'Instructions'}
              </Text>
            </View>

            {modalType === MODAL_TYPES.SELECT_INSTRUCTION &&
              !isEmpty(selectedItem) && (
                <TouchableOpacity
                  onPress={() => onDone(selectedItem)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.DONE}
                  </Text>
                </TouchableOpacity>
              )}
          </View>
          <Divider
            style={[
              globalStyles.divider,
              { backgroundColor: colors['lightTheme'].cloudedPearl },
            ]}
          />

          {modalType === MODAL_TYPES.SEND_PRICE ? (
            <View style={[globalStyles.p16]}>
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.mB10,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {'Instructions to the Buyer'}
                </Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onSelectInstruction}
                >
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
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.p14,
                  globalStyles.borderRd12,
                  globalStyles.mT14,
                  globalStyles.mB24,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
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

              <GradientButton
                onPress={onSendPriceList}
                text={Strings.SEND_PRICE_LIST}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                disabled={false}
                isLoading={false}
              />
            </View>
          ) : (
            <>
              <FlatList
                data={instructionsOptions}
                keyExtractor={(_, index) => `${index}`}
                renderItem={({ item, index }) => (
                  <InstructionComp item={item} index={index} />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[globalStyles.mT14]}
              />
            </>
          )}
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
