import { Ref, forwardRef, useMemo } from 'react';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../common';
import {
  dispatch,
  RecentSearchTypes,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { CustomersSearchView } from './customers-search-view';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../locales';

interface CustomerSearchModalProps {
  navigationScreen?: string;
}

export const CustomerSearchModal = forwardRef(
  (props: CustomerSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const { navigationScreen } = props;
    const snapPoints = useMemo(() => ['100%'], []);
    const activeOffsetY: [number, number] = [-300, 300];

    const onClosePress = () => {
      dispatch(updateSearchKey(''));
      ref?.current?.close();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
      >
        <View style={{ backgroundColor: colors['lightTheme'].header }}>
          <AnimatedSearchBar
            onPress={onClosePress}
            placeholder={Strings.SEARCH}
            recentSearchType={RecentSearchTypes.CUTOMERS}
          />
        </View>
        <View style={globalStyles.flex1}>
          <CustomersSearchView
            onClose={onClosePress}
            navigationScreen={navigationScreen}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  },
);
