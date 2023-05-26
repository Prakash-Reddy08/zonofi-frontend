import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { EmptyCustomerView } from '@zonofi/seller-components';
import { CustomersData } from '@zonofi/commerce-masters-stack';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { AppliedSmartFilterView, SmartFilter } from '@zonofi/seller-utilities';
import {
  CustomerData,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { Pagination, ThemeContext, LinearGradientCard } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { CustomSearchBar, SVGS } from '@zonofi/commerce-design-system';
interface CustomersScreenProps {}

const Customers: React.FC<CustomersScreenProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [customerList, setCustomerList] = useState<CustomerData[]>([]);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [search, setSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(20);
  const [highlight, setHighlight] = useState(false);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const editIcon = pricipalWorkspaceDetails?.type === 'S';

  React.useEffect(() => {
    if (!search) {
      setSearchText('');
      buildData();
    }
  }, [search]);

  React.useEffect(() => {
    buildData();
  }, [pageNo, appliedFilters, pageSize]);

  const buildData = async () => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
    };
    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.routes]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );
    const statusCode: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected);
    let isActive;
    let statusArray: boolean[] = [];
    statusCode?.forEach((x) => {
      if (x.value === 'Unlocked') {
        statusArray = [...statusArray, true];
      } else if (x.value === 'Locked') {
        statusArray = [...statusArray, false];
      }
    });
    const onBoardingStatus: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);

    let status;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'NotInvited') {
        status = 'N';
      } else if (x.value === 'Invited') {
        status = 'P';
      } else if (x.value === 'Accepted') {
        status = 'A';
      }
    });

    if (statusArray?.length > 0) {
      const regexPattern = new RegExp('true');
      isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];
    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchText?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchText };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }
    if (status) {
      payloadObj = { ...payloadObj, status };
    }
    const response = await getCustomerList(payloadObj);

    if (response) {
      setIsLoading(false);
      setStartRecord(response.data?.startRecord);
      setEndRecord(response.data?.endRecord);
      setTotalCount(response.data?.totalCount);
      setCustomerList(response.data?.customers ?? []);
    }
  };

  const handleKeyEnter = () => {
    buildData();
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ paddingBottom: '0.5%', flex: 1 }}
    >
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: editIcon ? '96%' : '97%',
            borderRadius: 4,
            marginHorizontal: 10,
            // marginTop: appliedFilters ? 0 : 10,
            position: 'relative',
            zIndex: 0,
            marginTop: editIcon ? 20 : 10,
          }}
        >
                <View
        style={{
          flexDirection: 'row',
          marginTop: hp(2),
          marginBottom: hp(1),
          alignItems: 'center',
          marginHorizontal: 10,
          justifyContent: 'space-between',
        }}
      >
        {!search ? (
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 24,
              color: theme.text.primary,
              marginLeft: 4,
            }}
          >
            Customers
          </Text>
        ) : (
          <CustomSearchBar
            search={search}
            setSearch={setSearch}
            searchText={searchText}
            setSearchText={setSearchText}
            heading={''}
            handleKeyEnter={handleKeyEnter}
          />
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {!search && (
            <TouchableOpacity
              style={[
                styles.icon,
                {
                  backgroundColor: theme.filter.header,
                },
              ]}
              onPress={() => setSearch(true)}
            >
              <Icon
                name={'search'}
                type={'font-awesome'}
                size={16}
                color={theme.filter.text}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={{ marginRight: 10 }}>
            <SmartFilter
              listInputItemOptions={[
                ListInputItemOptions.divisions,
                ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
                ListInputItemOptions.onboardingStatus,
              ]}
              stringInputItemOptions={[
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ]}
              salesPage={true}
              setHighlight={setHighlight}
              highlight={highlight}
              icon={
                highlight ? (
                  <img src={SVGS.FilterBlue} alt="" />
                ) : (
                  <img src={SVGS.Filters} alt="" />
                )
              }
            />
          </TouchableOpacity>
          <Pagination
            startRecord={startRecord}
            endRecord={endRecord}
            totalRecords={totalCount}
            pageNo={pageNo}
            lastPage={Math.ceil(totalCount / pageSize)}
            setPageNo={setPageNo}
            enable={true}
            setPageSize={setPageSize}
          />
        </View>
      </View>
      <AppliedSmartFilterView />
        {isLoading ? (
          <View style={{ flex: 1, height: '100vh' }}>
            <ActivityIndicator
              color={'#9295A5'}
              animating
              size={'large'}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          </View>
        ) : (
          <View
            style={{
              display: 'flex',
              width: '100%',
              maxHeight: '94%',
              minHeight: '95%',
            }}
          >
            {customerList?.length > 0 ? (
              <CustomersData
                customersList={customerList}
                buildData={buildData}
              />
            ) : (
              <>{response?.isSuccess && <EmptyCustomerView />}</>
            )}
          </View>
        )}
        </LinearGradientCard>

        {/* <View style={{ flexDirection: 'row', zIndex: 9999, height: '4%' }}> */}
        {/* <CustomerFilters
            onNextPage={onNextPage}
            onPreviousPage={onPreviousPage}
            startRecord={startRecord}
            endRecord={endRecord}
            totalRecords={totalCount}
          /> */}

        {/* </View> */}
       
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    width: 44,
    height: 38,
  },
  left: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
});

export const CustomersScreen = Customers;
