import React, { useEffect, useState } from 'react';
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
  RouteRecord,
  toggleBottomSheetModal,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetRouteQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useDispatch } from 'react-redux';

interface PaymentFilterProps {
  filter: CustomerPaymentFilter;
  setFilter: (filter: CustomerPaymentFilter) => void;
  requiredFilters: string[];
  applyFilter: () => void;
  includeToggleButton?: boolean;
}
export const PaymentFilter: React.FC<PaymentFilterProps> = ({
  filter,
  setFilter,
  requiredFilters,
  applyFilter,
  includeToggleButton,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fetch, response] = useLazyGetCustomerSearchRecordsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchRoute, routeResponse] = useLazyGetRouteQuery();
  const [searchRoute, setSearchRoute] = useState('');
  // const dispatch = useDispatch();
  const PaymentStatusList = [
    { value: 'Success', id: 'P' },
    { value: 'Failed', id: 'F' },
    { value: 'Cancelled', id: 'N' },
  ];
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [outstandingAmount, setOutstandingAmount] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [routeList, setRouteList] = useState<RouteRecord[]>();

  const onItemPress = (id: string) => {
    if (filter.status?.includes(id)) {
      const temp = filter.status;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, status: filtered });
    } else {
      const updated = [...(filter?.status ?? []), id];
      setFilter({ ...filter, status: updated });
    }
  };

  const onCustomerPress = (id: string) => {
    if (filter.customerName?.includes(id)) {
      const temp = filter.customerName;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, customerName: filtered });
    } else {
      const updated = [...(filter?.customerName ?? []), id];
      setFilter({ ...filter, customerName: updated });
    }
  };

  const onSingleCustomerPress = (id: string) => {
    if (filter.customerName?.includes(id)) {
      const temp = filter.customerName;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, customerName: filtered });
    } else {
      const updated = [id];
      setFilter({ customerName: updated });
    }
  };
  const onRoutePress = (id: string) => {
    if (filter.routeName?.includes(id)) {
      const temp = filter.routeName;
      const filtered = temp.filter((val) => val !== id);
      setFilter({ ...filter, routeName: filtered });
    } else {
      const updated = [...(filter?.routeName ?? []), id];
      setFilter({ ...filter, routeName: updated });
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

  React.useEffect(() => {
    fetchRoute({
      workspaceId: workspaceId,
      hierarchy: 'route',
    });
  }, [workspaceId]);

  React.useEffect(() => {
    if (routeResponse?.isSuccess && routeResponse?.data) {
      setRouteList(routeResponse?.data ?? []);
    }
  }, [routeResponse]);
  console.warn(routeList);

  const searchRouteName = (route: string) => {
    const temp = routeList;
    if (route.length > 2) {
      return temp?.filter((x) => x.customerGroupName.includes(route));
    }
    return routeList;
  };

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
                  selectedIds={filter?.status ?? []}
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
          color={colors.white.color}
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
              width={wp(60)}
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
                        selectedIds={filter?.customerName ?? []}
                        onPress={(id) => {
                          console.log('id', id);
                          includeToggleButton
                            ? onCustomerPress(id)
                            : onSingleCustomerPress(id);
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
          color={colors.white.color}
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
      icon: <Z_SVGS.RupeeWhite height={25} width={25} />,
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
          color={colors.white.color}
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
            selectedValue={filter?.pendingAmount?.key}
            onValueChange={(itemValue) =>
              setFilter({
                ...filter,
                pendingAmount: {
                  key: itemValue,
                  value: filter?.pendingAmount?.value ?? '',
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
              value={filter?.pendingAmount?.value ?? ''}
              style={styles.lightTextGrey}
              onChangeText={(text) => {
                const value = parseFloat(text.replace(/[^0-9\.]+/g, ''));
                setFilter({
                  ...filter,
                  pendingAmount: {
                    key: filter?.pendingAmount?.key ?? '',
                    value: isNaN(value) ? '0' : value?.toString(),
                  },
                });
              }}
            />
          </View>
        </>
      ),
    },
    {
      title: 'Route Name',
      icon: <Z_SVGS.MapPin />,
      selectedIcon: <Z_SVGS.MapPinGreen />,

      contents: (
        <View>
          <View style={{ marginRight: wp(18) }}>
            <SearchBar
              placeholder={'Search by Route Name'}
              setSearchTerm={(term) => {
                setSearchRoute(term);
                searchRouteName(term);
              }}
              width={wp(60)}
              variant={'notcancel'}
            />
          </View>
          {routeResponse.isFetching ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <EmptyCheckWrapper
              Component={
                <BottomSheetFlatList
                  style={{ maxHeight: hp(30) }}
                  data={routeResponse?.data}
                  renderItem={({ item }) => (
                    <View style={{ marginRight: wp(10) }}>
                      <CheckListItem
                        selectedIds={filter?.routeName ?? []}
                        onPress={(id) => {
                          console.log('id', id);
                          onRoutePress(id);
                        }}
                        listItem={{
                          value: item.customerGroupName,
                          id: item.customerGroupId,
                        }}
                      />
                    </View>
                  )}
                />
              }
              check={_.isEmpty(routeResponse?.data)}
              text="No Data"
            />
          )}
        </View>
      ),
    },
    {
      title: 'Invoice Number',
      icon: <Z_SVGS.Invoice />,
      selectedIcon: <Z_SVGS.InvoiceGreen />,

      contents: (
        <View style={styles.inputBox}>
          <TextInput
            value={invoiceNumber}
            style={styles.lightTextGrey}
            onChangeText={(text) => {
              setInvoiceNumber(text);
            }}
          />
        </View>
      ),
    },
    {
      title: 'Outstanding amount',
      icon: <Z_SVGS.Outstanding />,
      selectedIcon: <Z_SVGS.OutstandingGreen />,
      contents: (
        <>
          <Picker
            selectedValue={outstandingAmount}
            onValueChange={(itemValue) => outstandingAmount}
            mode="dropdown"
            style={styles.dropDownStyle}
          >
            <Picker.Item label="less than" />
            <Picker.Item label="equal to" />
            <Picker.Item label="greater than" />
          </Picker>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.lightTextGrey}
              value={inputValue}
              onChangeText={(text) => setInputValue(text)}
            />
          </View>
        </>
      ),
    },
  ];
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
  // const getRequiredFilters = () => {
  //   const temp: CustomerPaymentFilter[] = [];
  //   // console.warn(requiredFilters);
  //   requiredFilters.map((item) => {
  //     // console.warn(item);

  //       const curr = accordionList.find((x) => x.title === item);
  //     // console.warn(accordionList.find((x) => x.title === item)?.title);
  //     // temp.push(accordionList.find((x) => x.title === item));

  //       if (!_.isUndefined(curr)) {
  //         temp.push(curr);
  //       }
  //   });
  //   // return temp;
  // };

  // getRequiredFilters();
  return (
    <View style={styles.filterContainer}>
      {includeToggleButton && (
        <View style={styles.filterSubContainer}>
          <Text style={styles.text18}>{Strings.INCLUDE_PENDING_PAYMENTS}</Text>
          <Switch
            value={filter.includePendingPayments}
            onValueChange={(changedValue) => {
              setFilter({ ...filter, includePendingPayments: changedValue });
            }}
          />
        </View>
      )}
      <View style={styles.container}>
        <Text style={styles.semiBoldText}>{Strings.ALL_FILTERS}</Text>
        <Accordion
          list={accordionList.filter((x) => requiredFilters.includes(x.title))}
        />
      </View>
      <View style={styles.button}>
        <Button
          variant={'gradient'}
          text={'Apply Filters'}
          onPress={applyFilter}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  filterContainer: {
    backgroundColor: colors.onyx.color,
    marginHorizontal: wp(3),
  },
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
    paddingHorizontal: wp(3),

    // paddingHorizontal: 10,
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
