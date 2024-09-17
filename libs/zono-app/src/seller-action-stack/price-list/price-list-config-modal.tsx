import { Ref, forwardRef, useMemo, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  colors,
  Divider,
  globalStyles,
  InstructionListComp,
  MODAL_TYPES,
  PriceInstructionComponent,
  Strings,
  Text,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isEmpty } from 'lodash';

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
  onDismissSingle: () => void;
  onConfirmSingle: (params: { date: Date }) => void;
  visible: boolean;
  date: Date | undefined;
  onDatePress: () => void;
}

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
      onDismissSingle,
      onConfirmSingle,
      visible,
      date,
      onDatePress,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const sendPricePoints = useMemo(() => ['62%'], []);
    const instructionPoints = useMemo(() => ['94%'], []);

    const [selectedItem, setSelectedItem] = useState<InstructionsOptions>();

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
            <PriceInstructionComponent
              onSelectInstruction={onSelectInstruction}
              inputValue={inputValue}
              onChangeText={(text) => {
                onChangeText(text);
              }}
              isEnabled={isEnabled}
              onValueChange={onValueChange}
              onSendPriceList={onSendPriceList}
              onDismissSingle={onDismissSingle}
              onConfirmSingle={onConfirmSingle}
              visible={visible}
              date={date}
              onDatePress={onDatePress}
            />
          ) : (
            <FlatList
              data={instructionsOptions}
              keyExtractor={(_, index) => `${index}`}
              renderItem={({ item, index }) => (
                <InstructionListComp
                  item={item}
                  index={index}
                  onItemSelect={(item) => setSelectedItem(item)}
                  selectedItem={selectedItem}
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[globalStyles.mT14]}
            />
          )}
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
