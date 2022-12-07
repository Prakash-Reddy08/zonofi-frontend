import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import {
  Button,
  colors,
  fontConfig,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  SearchBar,
  LoadingSpinner,
  EmptyCheckWrapper,
  CheckListItem,
  Accordion,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Switch } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { Picker } from '@react-native-picker/picker';
import {
  CustomerPaymentFilter,
  customerPaymentFilterList,
  getCustomerNameFilterList,
  getWorkspaceId,
  toggleBottomSheetModal,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useDispatch } from 'react-redux';

interface PaymentFilterProps {}
export const PaymentFilter: React.FC<PaymentFilterProps> = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fetch, response] = useLazyGetCustomerSearchRecordsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const dispatch = useDispatch();
  const PaymentStatusList = [
    { value: 'Success', id: 'P' },
    { value: 'Failed', id: 'F' },
    { value: 'Cancelled', id: 'N' },
  ];

  const routesList = [
    { value: 'Route 01', selected: true },
    { value: 'Route 02', selected: false },
  ];
  const customerCodes = [
    { value: '#55677899', selected: true },
    dispatch,
    { value: '#55677899', selected: false },
  ];
  const Customer = useAppSelector(getCustomerNameFilterList);
  const [filter, setFilter] = useState<CustomerPaymentFilter>(Customer);

  const onItemPress = (id: string) => {
    if (filter.status.includes(id)) {
      const temp = filter.status;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, status: filtered });
    } else {
      const updated = [...filter.status, id];
      setFilter({ ...filter, status: updated });
    }
  };

  const onCustomerPress = (id: string) => {
    if (filter.customerName.includes(id)) {
      const temp = filter.customerName;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, customerName: filtered });
    } else {
      const updated = [...filter.customerName, id];
      setFilter({ ...filter, customerName: updated });
    }
  };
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
      selectedIcon: <Z_SVGS.BoxFocussed />,
      contents: (
        <>
          <FlatList
            data={PaymentStatusList}
            renderItem={({ item }) => (
              <View style={{ marginRight: wp(10) }}>
                <CheckListItem
                  listItem={item}
                  onPress={(id) => onItemPress(id)}
                  selectedIds={filter.status}
                />
              </View>
            )}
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
      selectedIcon: (
        <Icon
          type={'font-awesome'}
          name={'user'}
          color={colors.mediumAquamarine.color}
          size={25}
          style={{ marginHorizontal: 2 }}
        />
      ),
      contents: (
        <View>
          <View style={{ marginRight: wp(12) }}>
            <SearchBar
              placeholder="Search Customer Name"
              setSearchTerm={(term) => {
                setSearchTerm(term);
              }}
              width={wp(75)}
              variant={'notcancel'}
            />
          </View>
          {response.isFetching ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <EmptyCheckWrapper
              Component={
                <BottomSheetFlatList
                  style={{ maxHeight: hp(30) }}
                  data={response.data?.records}
                  renderItem={({ item }) => (
                    <View style={{ marginRight: wp(10) }}>
                      <CheckListItem
                        selectedIds={filter.customerName}
                        onPress={(id) => {
                          console.log('id', id);
                          onCustomerPress(id);
                        }}
                        listItem={{ value: item.companyName, id: item.id }}
                      />
                    </View>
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
      selectedIcon: (
        <Icon
          type={'feather'}
          name={'at-sign'}
          color={colors.mediumAquamarine.color}
          size={25}
        />
      ),
      contents: (
        <>
          <View style={styles.inputBox}>
            <TextInput
              value={filter.customerCode}
              style={styles.lightTextGrey}
              onChangeText={(text) => {
                setFilter({ ...filter, customerCode: text });
              }}
            />
          </View>
        </>
      ),
    },
    {
      title: 'Payment Id',
      icon: <Z_SVGS.RupeeSymbol height={25} width={25} />,
      selectedIcon: <Z_SVGS.RupeeFocussed height={25} width={25} />,

      contents: (
        <>
          <View style={styles.inputBox}>
            <TextInput
              value={filter.paymentId}
              style={styles.lightTextGrey}
              onChangeText={(text) => {
                setFilter({ ...filter, paymentId: text });
              }}
            />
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
      selectedIcon: (
        <Icon
          type={'antdesign'}
          name={'checkcircle'}
          color={colors.mediumAquamarine.color}
          size={25}
        />
      ),
      contents: (
        <>
          <Picker
            selectedValue={filter.pendingAmount.key}
            onValueChange={(itemValue) =>
              setFilter({
                ...filter,
                pendingAmount: {
                  key: itemValue,
                  value: filter.pendingAmount.value,
                },
              })
            }
            mode="dropdown"
            style={styles.dropDownStyle}
          >
            <Picker.Item label="less than" value={'lt'} />
            <Picker.Item label="equal to" value={'eq'} />
            <Picker.Item label="greater than" value={'gt'} />
          </Picker>
          <View style={styles.inputBox}>
            <TextInput
              value={filter.pendingAmount.value}
              style={styles.lightTextGrey}
              onChangeText={(text) => {
                const value = parseFloat(text.replace(/[^0-9\.]+/g, ''));
                setFilter({
                  ...filter,
                  pendingAmount: {
                    key: filter.pendingAmount.key,
                    value: isNaN(value) ? '0' : value?.toString(),
                  },
                });
              }}
            />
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
        <Switch
          value={filter.includePendingPayments}
          onValueChange={(changedValue) =>
            setFilter({ ...filter, includePendingPayments: changedValue })
          }
        />
      </View>
      <View style={styles.container}>
        <Text style={styles.semiBoldText}>{Strings.ALL_FILTERS}</Text>
        <Accordion list={accordionList} />
      </View>
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={'Apply Filters'}
          onPress={() => {
            dispatch(customerPaymentFilterList(filter));
            dispatch(toggleBottomSheetModal(false));
          }}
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
    color: colors.white.color,
    ...fontConfig.default.regular,
  },
  lightTextGrey: {
    fontSize: 14,
    color: colors.white.color,
    ...fontConfig.default.regular,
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
    borderWidth: 1,
    borderColor: colors.manatee.color,
    marginRight: wp(11),
  },
  dropDownStyle: {
    backgroundColor: colors.onyx.secondary,
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white.color,
    marginRight: wp(11),
  },
  button: { marginHorizontal: wp(6), marginVertical: hp(3) },
});
