import React, { Ref, forwardRef } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { Divider } from 'react-native-paper';
import { SearchBar } from './search-bar';
import Icon from 'react-native-easy-icon';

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
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{ height: 0 }}
        handleStyle={{
          backgroundColor: colors['lightTheme'].brightGray,
        }}
        activeOffsetY={[-250, 250]}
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
              globalStyles.pV16,
              globalStyles.mT8,
              { backgroundColor: colors['lightTheme'].secondary },
            ]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              <SearchBar
                placeholder={searchPlaceholder}
                crossIcon
                onCrossIconPress={onSearchClose}
                containerStyle={[
                  globalStyles.p12,
                  globalStyles.elevatedBackdrop,
                ]}
                placeHolderStyle={[globalStyles.poppinMedium10]}
              />
              <TouchableOpacity style={[globalStyles.mH8]}>
                <Icon
                  name="sliders"
                  type="font-awesome"
                  size={25}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
            </View>
            <Divider
              style={[
                globalStyles.divider,
                { backgroundColor: colors['lightTheme'].black },
              ]}
            />
            <View style={[globalStyles.mH8]}>{searchList}</View>
          </View>
        </ScrollView>
      </BottomSheetModal>
    );
  }
);
