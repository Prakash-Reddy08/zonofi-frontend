import { Ref, forwardRef, useMemo, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isEmpty } from 'lodash';
import { BottomSheetModalWrapper, Divider, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { MODAL_TYPES } from '../../types';
import { Strings } from '../../constants';
import { PriceInstructionComponent } from './price-instructions-component';
import { InstructionListComp } from './instructions-list-component';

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
  onSendPriceList: () => void;
  inputValue: string;
  onClose: () => void;
  onSelectInstruction: () => void;
  modalType: string;
  onDone: (item: InstructionsOptions) => void;
  isEnabled: boolean;
  onValueChange: () => void;
  onDatePress: () => void;
  date: Date | undefined;
  onDismissSingle: () => void;
  onConfirmSingle: (params: any) => void;
  visible: boolean;
}

export const PriceListConfigModal = forwardRef(
  (props: PriceListConfigModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      onChangeText,
      onSendPriceList,
      inputValue,
      onClose,
      onSelectInstruction,
      modalType,
      onDone,
      isEnabled,
      onValueChange,
      onDatePress,
      date,
      onDismissSingle,
      onConfirmSingle,
      visible,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const [selectedItem, setSelectedItem] = useState<InstructionsOptions>();
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
        onBackAction={() => {}}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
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
            <TouchableOpacity
              onPress={() => {
                if (modalType === MODAL_TYPES.SEND_PRICE) {
                  setSelectedItem(undefined);
                }
                onClose?.();
              }}
              activeOpacity={0.7}
            >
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
                  ? Strings.OPTIONAL_SETTINGS
                  : Strings.INSTRUCTIONS}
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
              onSendPriceList={() => {
                onSendPriceList?.();
                setSelectedItem(undefined);
              }}
              isEnabled={isEnabled}
              onValueChange={onValueChange}
              onDatePress={onDatePress}
              date={date}
              onDismissSingle={onDismissSingle}
              onConfirmSingle={onConfirmSingle}
              visible={visible}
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
              contentContainerStyle={[globalStyles.mT14, globalStyles.pB50]}
            />
          )}
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
