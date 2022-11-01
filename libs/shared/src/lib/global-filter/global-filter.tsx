import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { Accordion } from '../accordian/accordian';
import { CheckListItem } from '../check-list-item/check-list-item';
import {
  Button,
  colors,
  fontConfig,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { SearchBar } from '../search-bar/search-bar';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Switch } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { Picker } from '@react-native-picker/picker';
import {
  getWorkspaceId,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';
import { EmptyCheckWrapper } from '../empty-check-wrapper/empty-check-wrapper';
import _ from 'lodash';
import {
  BottomSheetFlatList,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';

interface GlobalFilterProps {}
export const GlobalFilter: React.FC<GlobalFilterProps> = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fetch, response] = useLazyGetCustomerSearchRecordsQuery();
  const [selectedItem, setSelectedItem] = useState('');

  const workspaceId = useAppSelector(getWorkspaceId);
  const PaymentStatusList = [
    { value: 'Success', selected: true },
    { value: 'Failed', selected: false },
    { value: 'Cancelled', selected: false },
  ];
  const customerNameList = [
    { value: 'Sri Karilali Amman', selected: true },
    { value: 'M/S Mahesh & Co', selected: false },
  ];
  const routesList = [
    { value: 'Route 01', selected: true },
    { value: 'Route 02', selected: false },
  ];
  const customerCodes = [
    { value: '#55677899', selected: true },
    { value: '#55677899', selected: false },
  ];
  const [filterInputs, setFilterInputs] = useState();

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      fetch({
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        pageNo: 1,
        pageSize: 10,
        workspaceId: workspaceId,
        searchKey: searchTerm,
      });
    } else {
      fetch({
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        pageNo: 1,
        pageSize: 10,
        workspaceId: workspaceId,
        searchKey: undefined,
      });
    }
  }, [searchTerm, workspaceId]);

  const accordionList = [
    {
      title: 'Payment Status',
      icon: <Z_SVGS.Boxes />,
      contents: (
        <>
          <FlatList
            data={PaymentStatusList}
            renderItem={({ item }) => <CheckListItem listItem={item} />}
          />
        </>
      ),
    },
    {
      title: 'Customer Name',
      icon: (
        <Icon
          type={'font-awesome'}
          name={'user'}
          color={colors.manatee.color}
          size={25}
          style={{ marginHorizontal: 2 }}
        />
      ),
      contents: (
        <View>
          <SearchBar
            placeholder="Search Customer Name"
            getSearchTerm={(term) => {
              setSearchTerm(term);
            }}
          />
          {response.isFetching ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <EmptyCheckWrapper
              Component={
                <BottomSheetFlatList
                  style={{ maxHeight: hp(30) }}
                  data={response.data?.records}
                  renderItem={({ item }) => (
                    <CheckListItem
                      selectedId={selectedItem}
                      onPress={(id) => {
                        console.log('id', id);
                        setSelectedItem(id);
                      }}
                      listItem={item}
                    />
                  )}
                />
              }
              check={_.isEmpty(response.data?.records)}
              text="No Data"
            />
          )}
        </View>
      ),
    },
    {
      title: 'Customer Code',
      icon: (
        <Icon
          type={'feather'}
          name={'at-sign'}
          color={colors.manatee.color}
          size={25}
        />
      ),
      contents: (
        <>
          <View style={styles.inputBox}>
            <TextInput value={''} style={styles.lightTextGrey} />
          </View>
        </>
      ),
    },
    {
      title: 'Payment Id',
      icon: <Z_SVGS.RupeeSymbol height={25} width={25} />,
      contents: (
        <>
          <View style={styles.inputBox}>
            <TextInput value={''} style={styles.lightTextGrey} />
          </View>
        </>
      ),
    },
    {
      title: 'Paid Amount',
      icon: (
        <Icon
          type={'antdesign'}
          name={'checkcircle'}
          color={colors.manatee.color}
          size={25}
        />
      ),
      contents: (
        <>
          <Picker
            selectedValue={filterInputs}
            onValueChange={(itemValue, itemIndex) => setFilterInputs(itemValue)}
            mode="dropdown"
            style={styles.dropDownStyle}
            itemStyle={{ backgroundColor: 'red' }}
          >
            <Picker.Item label="less than" value={'lt'} />
            <Picker.Item label="equal to" value={'eq'} />
            <Picker.Item label="greater than" value={'gt'} />
          </Picker>
          <View style={styles.inputBox}>
            <TextInput value={''} style={styles.lightTextGrey} />
          </View>
        </>
      ),
    },
  ];
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);

  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);

  return (
    <View style={styles.filterContainer}>
      <View style={styles.filterSubContainer}>
        <Text style={styles.text18}>{Strings.INCLUDE_PENDING_PAYMENTS}</Text>
        <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
      </View>
      <View style={styles.container}>
        <Text style={styles.semiBoldText}>{Strings.ALL_FILTERS}</Text>
        <Accordion list={accordionList} />
      </View>
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={'Apply Filters'}
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: { backgroundColor: colors.onyx.color },
  filterSubContainer: {
    backgroundColor: colors.darkGunmetal.quaternary,
    borderRadius: 4,
    width: wp(92),
    height: hp(6),
    marginLeft: wp(4),
    marginTop: hp(2),
    paddingHorizontal: wp(3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text18: {
    fontSize: 18,
    ...fontConfig.default.regular,
    color: colors.white.color,
  },
  lightText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
  },
  lightTextGrey: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee.color,
  },
  container: {
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  semiBoldText: {
    fontSize: 14,
    ...fontConfig.default.regular,
    color: colors.white.color,
    letterSpacing: 1,
    paddingTop: 10,
    paddingBottom: 20,
    paddingLeft: 10,
  },
  inputBox: {
    backgroundColor: colors.onyx.secondary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 10,
  },
  dropDownStyle: {
    backgroundColor: colors.onyx.secondary,
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white.color,
  },
  button: { marginHorizontal: wp(6), marginVertical: hp(3) },
});
