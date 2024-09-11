import { Ref, forwardRef, useMemo } from 'react';
import { View, FlatList } from 'react-native';
import { dispatch, updateAllSelectedItem } from '@zonofi/seller-rtk-store';
import {
  AddCustomerHeader,
  CfaItemView,
  colors,
  globalStyles,
  Strings,
  Text,
  useCustomerCFAsDivisionSelectionModal,
} from '@zonofi/zono-app';
import { BottomSheetModalWrapper, GradientButton } from '../common';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomerCFAsDivisionSelectionModalProps {
  onBackdropPress: () => void;
  onClose: () => void;
  onPreviewButtonPress?: (item: any) => void;
}

export const CustomerCFAsDivisionSelectionModal = forwardRef(
  (
    props: CustomerCFAsDivisionSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const { onBackdropPress, onClose, onPreviewButtonPress } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['95%'], []);

    const {
      cfasData,
      allSelectedItems,
      divisionData,
      onItemPress,
      onPreviewPress,
    } = useCustomerCFAsDivisionSelectionModal({ onPreviewButtonPress });

    const ModalRenderComponent = () => {
      return (
        <>
          <AddCustomerHeader
            mainTitle={Strings.ADD_CFAS_DIVISION}
            leftButtonPress={() => {
              dispatch(updateAllSelectedItem({}));
              onClose?.();
            }}
            showSearch
          />
          <View
            style={[
              globalStyles.flex1,
              globalStyles.pH16,
              { backgroundColor: colors['lightTheme'].cloudedPearl },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOne,
                globalStyles.mB12,
                globalStyles.mT24,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >{`${cfasData?.length} ${Strings.CFAS}`}</Text>

            <FlatList
              extraData={cfasData}
              data={cfasData}
              renderItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  onItemPress={onItemPress}
                  isLast={index === cfasData?.length - 1}
                  numberOfDivisions={divisionData?.totalRecords}
                  checDefaultCfa={true}
                />
              )}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[globalStyles.pB100]}
            />
          </View>
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posBottom10,
              globalStyles.posLeft16,
              globalStyles.posRight16,
            ]}
          >
            <GradientButton
              onPress={onPreviewPress}
              text={Strings.PREVIEW}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient
              )}
              disabled={allSelectedItems?.length === 0}
            />
          </View>
        </>
      );
    };
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={() => {}}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <ModalRenderComponent />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
