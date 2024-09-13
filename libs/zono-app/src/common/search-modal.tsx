import React, { Ref, forwardRef } from 'react';
import { ScrollView, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { SearchBar } from './search-bar';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';

interface SearchModalProps {
  searchPlaceholder: string;
  onSearchClose: () => void;
  searchList: JSX.Element | JSX.Element[];
}

export const SearchModal = forwardRef(
  (props: SearchModalProps, ref: Ref<BottomSheetModal>) => {
    const { onSearchClose, searchList, searchPlaceholder } = props;
    const snapPoints = React.useMemo(() => ['93%'], []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{ height: 0 }}
        handleStyle={{
          backgroundColor: colors['lightTheme'].brightGray,
        }}
        activeOffsetY={[-250, 250]}
        hasBlur={false}
      >
        <ScrollView
          style={[
            {
              backgroundColor: colors['lightTheme'].brightGray,
            },
          ]}
        >
          <View
            style={[
              globalStyles.borderRd8,
              globalStyles.mH12,
              { backgroundColor: colors['lightTheme'].secondary },
            ]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              <SearchBar
                placeholder={searchPlaceholder}
                crossIcon
                onCrossIconPress={onSearchClose}
                containerStyle={[globalStyles.elevatedBackdrop]}
                placeHolderStyle={[globalStyles.ttHovesMedium10]}
              />
            </View>
            <View style={[globalStyles.mH8]}>{searchList}</View>
          </View>
        </ScrollView>
      </BottomSheetModalWrapper>
    );
  }
);
