import { forwardRef, Ref, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, InteractionManager, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';
import { colors, globalStyles } from '../styles';
import { AnimatedSearchBar } from './animated-search-bar';
import { Strings } from '../locales';
import { Divider } from './divider';
import { COUNTRIES_DATA, CountryObject } from '@zonofi/i18n';
import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { TouchableEvent } from './touchable-event';
import { Text } from './text';
import { SVGS } from '../assets';

interface CountryListModalProps {
  handleClose?: () => void;
  onCountrySelectPress?: (item: CountryObject) => void;
  currentCountry?: CountryObject;
}

const ITEM_HEIGHT = 41.5;

export const CountryListModal = forwardRef(
  (props: CountryListModalProps, ref: Ref<BottomSheetModal>) => {
    const { handleClose, onCountrySelectPress, currentCountry } = props;
    const snapPoints = useMemo(() => ['94%'], []);

    const flatListRef = useRef<FlatList>(null);

    const searchKey = useAppSelector(getSearchKey);
    const [countryData, setCountryData] =
      useState<CountryObject[]>(COUNTRIES_DATA);

    useEffect(() => {
      const trimmed = searchKey?.trim() ?? '';

      if (trimmed.length < 3) {
        setCountryData(COUNTRIES_DATA);
        return;
      }

      const lower = trimmed.toLowerCase();
      const filtered = COUNTRIES_DATA.filter(
        (item) =>
          item.name.toLowerCase().includes(lower) ||
          item.dial_code.toLowerCase().includes(lower) ||
          item.code.toLowerCase().includes(lower)
      );

      setCountryData(filtered);
    }, [searchKey]);

    const renderItem = ({
      item,
      index,
    }: {
      item: CountryObject;
      index: number;
    }) => (
      <TouchableEvent
        onPress={() => onCountrySelectPress?.(item)}
        key={index}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.mB6,
          globalStyles.pV8,
          globalStyles.pH16,
          {
            backgroundColor:
              currentCountry?.code === item?.code
                ? colors['lightTheme'].lightIceBlue
                : colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          <Text style={{ color: colors['lightTheme'].black }}>{item.flag}</Text>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].black },
            ]}
          >{`${item.name} (${item.dial_code})`}</Text>
        </View>

        {currentCountry?.code === item?.code && <SVGS.SelectedCheck />}
      </TouchableEvent>
    );

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        onBackdropPress={handleClose}
        handleComponent={null}
        onDismiss={handleClose}
        activeOffsetY={[-300, 300]}
        onChange={(index) => {
          if (index === 0 && currentCountry && flatListRef.current) {
            const itemIndex = countryData.findIndex(
              (item) => item.code === currentCountry.code
            );
            if (itemIndex >= 0) {
              InteractionManager.runAfterInteractions(() => {
                flatListRef.current?.scrollToIndex({
                  index: itemIndex,
                  animated: true,
                  viewPosition: 0.5,
                });
              });
            }
          }
        }}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pT16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.flex1]}>
            <AnimatedSearchBar
              placeholder={Strings.SEARCH}
              showSearchIcon
              iconColor={colors['lightTheme'].jetBlack}
              placeholderTextColor={colors['lightTheme'].dimGray}
              placeHolderStyle={[globalStyles.ttHovesRegular16]}
              ICON_SIZE={18}
              autoFocus={false}
              searchParentViewStyle={{
                ...globalStyles.pH0,
                ...globalStyles.pB16,
              }}
              searchContainerStyle={{
                ...globalStyles.borderWidth1,
                ...globalStyles.mH16,
                borderColor: colors['lightTheme'].mistGray,
                backgroundColor: colors['lightTheme'].white,
              }}
              hideVerticalSpace
              hideCancel
            />
            <Divider
              style={{ backgroundColor: colors['lightTheme'].mistGray }}
            />

            <View style={[globalStyles.flex1]}>
              <FlatList
                ref={flatListRef}
                data={countryData}
                keyExtractor={(_, index) => index.toString()}
                getItemLayout={(_, index) => ({
                  length: ITEM_HEIGHT,
                  offset: ITEM_HEIGHT * index,
                  index,
                })}
                renderItem={renderItem}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
