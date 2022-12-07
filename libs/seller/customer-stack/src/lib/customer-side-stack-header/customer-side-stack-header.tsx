import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Avatar, Header, SearchBar } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  filterList,
  getCustomerSearch,
  getFilterText,
  getCustomerBottomSheetModalState,
  getWorkspace,
  setCustomerSearch,
  toggleCustomerBottomSheetModal,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import { Strings } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import CustomerFilterBottomModal from '../customer-filter-bottom-modal/customer-filter-bottom-modal';

/* eslint-disable-next-line */
export interface CustomerSideStackHeaderProps {}

export const CustomerSideStackHeader: React.FC<
  CustomerSideStackHeaderProps
> = ({}) => {
  const workspace = useAppSelector(getWorkspace);
  const [searchText, setSearchText] = React.useState(
    useAppSelector(getFilterText)
  );
  const searchOpen = useAppSelector(getCustomerSearch);
  const dispatch = useDispatch();
  const toggleBottomSheet = () => {
    dispatch(toggleCustomerBottomSheetModal(true));
  };
  const toggle = useAppSelector(getCustomerBottomSheetModalState);
  console.warn('pressed', toggle);
  return searchOpen ? (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.richBlack.color,
        paddingTop: hp(2),
      }}
    >
      <SearchBar
        defaultValue={searchText}
        placeholder={Strings.SEARCH_CUSTOMER}
        setSearchTerm={setSearchText}
        width={wp(75)}
        searchText={() => {
          dispatch(filterList(searchText));
        }}
        onCancel={() => {
          dispatch(setCustomerSearch(false));
          setSearchText('');
          dispatch(filterList(''));
        }}
        variant={'oncancel'}
      />
    </View>
  ) : (
    <>
      <Header
        leftContainer={
          <View style={styles.rowContainer}>
            <Avatar
              title={workspace?.spaceName ? workspace?.spaceName : ''}
              profileUrl={workspace.profilePic}
            />
            <Text style={styles.spaceName}>
              {_.startCase(_.camelCase(workspace.spaceName))}
            </Text>
          </View>
        }
        rightContainer={
          <View style={[styles.rowContainer, styles.margin]}>
            <TouchableOpacity
              style={styles.padding}
              onPress={() => {
                dispatch(setCustomerSearch(true));
              }}
            >
              <Z_SVGS.Search
                //@ts-ignore
                height={20}
                width={20}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.padding}
              onPress={toggleBottomSheet}
            >
              <Z_SVGS.Filter
                //@ts-ignore
                height={20}
                width={20}
              />
            </TouchableOpacity>
          </View>
        }
      />
    </>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceName: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
    paddingLeft: wvp(10),
  },
  padding: { paddingHorizontal: wvp(5) },
  margin: { marginBottom: hvp(5) },
});
