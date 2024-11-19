import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AddCustomerHeader,
  BottomSheetModalWrapper,
  CFAWithMOQ,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AssignCfaItem } from './assigned-cfa-item';
import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';

interface CfaSelectionModalProps {}

export const CfaSelectionModal = React.forwardRef<
  BottomSheetModal,
  CfaSelectionModalProps
>((props, ref) => {
  const insets = useSafeAreaInsets();
  const statusBarHeight = insets.top;
  const activeOffsetY = [-300, 300];
  const snapPoints = React.useMemo(() => ['90%'], []);
  const searchKey = useAppSelector(getSearchKey);
  const { cfaWithMOQ, selectedCfaWithMOQ, setSelectedCfaWithMOQ } =
    useAddProductContext();
  const [searchData, setSearchData] = React.useState<CFAWithMOQ[]>(cfaWithMOQ);
  const onClose = () => {
    ref?.current?.dismiss();
  };

  const onCheckboxPress = React.useCallback(
    (id: string) => {
      setSelectedCfaWithMOQ((prev) => {
        if (prev.length > 1) {
          const isSelected = prev.find((item) => item.cfaId === id);
          if (isSelected) {
            return prev.filter((item) => item.cfaId === id);
          } else {
            const foundCfaWithMOQ = cfaWithMOQ.find(
              (item) => item.cfaId === id
            );
            return [...prev, foundCfaWithMOQ!];
          }
        }
        return [...prev];
      });
    },
    [cfaWithMOQ]
  );

  const onUpdateMOQ = React.useCallback((id: string, val: string) => {
    setSelectedCfaWithMOQ((prev) =>
      prev.map((item) => {
        if (item.cfaId === id) {
          return {
            ...item,
            moq: val,
          };
        }

        return { ...item };
      })
    );
  }, []);

  React.useEffect(() => {
    if (searchKey) {
      const searchDataTemp = cfaWithMOQ.filter((cfa) =>
        cfa.name.toLowerCase().includes(searchKey.toLowerCase())
      );
      setSearchData(searchDataTemp);
    } else {
      setSearchData(cfaWithMOQ);
    }
  }, [cfaWithMOQ]);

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
          searchBarPlaceholder={Strings.SEARCH_WITH_CFA}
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
          >{`${cfaWithMOQ?.length} ${Strings.CFAS}`}</Text>

          <FlatList
            extraData={selectedCfaWithMOQ}
            data={searchData}
            renderItem={({ item, index }) => (
              <AssignCfaItem
                key={index}
                id={item.cfaId}
                name={item.name}
                moq={
                  selectedCfaWithMOQ.find((cfa) => cfa.cfaId === item.cfaId)
                    ?.moq || ''
                }
                onCheckboxPress={onCheckboxPress}
                onUpdateMOQ={onUpdateMOQ}
                totalCount={selectedCfaWithMOQ.length}
                isSelected={
                  !!selectedCfaWithMOQ.find((cfa) => cfa.cfaId === item.cfaId)
                }
                isEditFlow={false}
                divisionCount={item.divionsCount}
              />
            )}
            keyExtractor={(item) => item.cfaId.toString()}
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
