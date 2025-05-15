import React from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  BottomSheetModalHeader,
  BottomSheetModalWrapper,
  CFAWithMOQ,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AssignCfaItem } from './assigned-cfa-item';
import {
  dispatch,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FlashList } from '@shopify/flash-list/src';
import { isIos } from '@zonofi/common';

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
    (item: CFAWithMOQ) => {
      setSelectedCfaWithMOQ((prev) => {
        const selectedCfa = prev?.find(
          (prevItem) => prevItem?.cfaId === item.cfaId
        );
        if (selectedCfa) {
          if (!item?.isDefault)
            return prev?.filter((prevItem) => prevItem?.cfaId !== item.cfaId);
          else return prev;
        } else {
          return [...prev, item];
        }
      });
    },
    [setSelectedCfaWithMOQ]
  );

  const onUpdateMOQ = React.useCallback(
    (id: string, val: string) => {
      setSelectedCfaWithMOQ((prev) =>
        prev.map((item) => {
          if (item.cfaId === id) {
            return {
              ...item,
              moq: val,
            };
          }
          return item;
        })
      );
    },
    [setSelectedCfaWithMOQ]
  );

  React.useEffect(() => {
    if (searchKey) {
      const searchDataTemp = cfaWithMOQ.filter((cfa) =>
        cfa?.name?.toLowerCase().includes(searchKey?.toLowerCase())
      );
      setSearchData(searchDataTemp);
    } else {
      setSearchData(cfaWithMOQ);
    }
  }, [searchKey, cfaWithMOQ]);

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
        <BottomSheetModalHeader
          isContainerFlex={false}
          onClose={onClose}
          headerText={Strings.ADD_CFAS_DIVISION}
          headerStyle={{ minWidth: ACTUAL_WIDTH * 0.4 }}
          containerStyle={[
            {
              borderBottomWidth: 0,
              paddingBottom: 5,
              paddingTop: 10,
            },
          ]}
        />
        <AnimatedSearchBar
          onPress={() => {
            dispatch(updateSearchKey(''));
            onClose();
          }}
          showSearchIcon={true}
          placeholder={Strings.SEARCH_WITH_CFA}
          hideCancel={true}
          placeHolderStyle={[
            globalStyles.height47,
            globalStyles.pV0,
            globalStyles.ttHovesMedium15,
          ]}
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

          <FlashList
            data={searchData}
            renderItem={({ item, index }) => {
              const foundItem = selectedCfaWithMOQ.find(
                (cfa) => cfa?.cfaId === item?.cfaId
              );
              return (
                <AssignCfaItem
                  key={index}
                  id={item.cfaId}
                  name={item.name}
                  index={index}
                  item={item}
                  moq={foundItem?.moq || item.moq}
                  onCheckboxPress={onCheckboxPress}
                  onUpdateMOQ={onUpdateMOQ}
                  totalCfaCount={selectedCfaWithMOQ.length}
                  containerLength={searchData.length}
                  isSelected={!!foundItem}
                  isDefault={!!foundItem?.isDefault}
                  isEditFlow={false}
                  containerStyle={[
                    {
                      borderRadius: 0,
                      padding: 0,
                    },
                    index === 0 && globalStyles.borderRdTop12,
                    index + 1 === searchData.length &&
                      globalStyles.borderRdBottom12,
                    index + 1 === searchData.length && globalStyles.pB16,
                    globalStyles.pT16,
                    globalStyles.pL16,
                  ]}
                />
              );
            }}
            keyExtractor={(item) => item?.cfaId?.toString()}
            extraData={selectedCfaWithMOQ}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </View>
        <View
          style={[
            globalStyles.posAbsolute,
            isIos() ? globalStyles.posBottom20 : globalStyles.posBottom12,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onClose}
            text={Strings.NEXT}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={selectedCfaWithMOQ?.length === 0}
          />
        </View>
      </BottomSheetView>
    </BottomSheetModalWrapper>
  );
});
