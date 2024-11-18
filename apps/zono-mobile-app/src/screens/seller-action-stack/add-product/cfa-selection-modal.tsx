import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Location } from '@zonofi/seller-rtk-store';
import {
  AddCustomerHeader,
  BottomSheetModalWrapper,
  CfaItemView,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CfaSelectionModalProps {}

export const CfaSelectionModal = React.forwardRef<
  BottomSheetModal,
  CfaSelectionModalProps
>((props, ref) => {
  const insets = useSafeAreaInsets();
  const statusBarHeight = insets.top;
  const activeOffsetY = [-300, 300];
  const snapPoints = React.useMemo(() => ['90%'], []);
  const [cfasData, setCfasData] = React.useState<Location[]>([]);
  const onClose = () => {
    ref?.current?.dismiss();
  };
  const onItemPress = () => {};
  return (
    <BottomSheetModalWrapper
      ref={ref}
      snapPoints={snapPoints}
      topInset={statusBarHeight}
      activeOffsetY={activeOffsetY}
      hasBlur={true}
      enablePanDownToClose={false}
      onBackAction={() => {}}
    >
      <BottomSheetView style={[globalStyles.flex1]}>
        <AddCustomerHeader
          mainTitle={Strings.ADD_CFAS_DIVISION}
          leftButtonPress={() => {
            onClose?.();
          }}
          showSearch
        />
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH12,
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
                numberOfDivisions={20}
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
            onPress={() => {}}
            text={Strings.PREVIEW}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={false}
          />
        </View>
      </BottomSheetView>
    </BottomSheetModalWrapper>
  );
});
