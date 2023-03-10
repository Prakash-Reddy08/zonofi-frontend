import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { CustomersData, CustomerFilters } from '@zonofi/seller-components';
import { connect } from 'react-redux';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  userOperations,
  useAppSelector,
  customerOperations,
  getAppliedFilters,
  ListInputItemOptions,
  InputItem,
  StringInputItemOptions,
  Customer,
} from '@zonofi/seller-store';
import { AppliedSmartFilterView } from 'libs/seller/components/src/lib/SmartFilter';

interface CustomersScreenProps {
  workspaceId: string;
  getCustomerList: any;
}

const Customers: React.FC<CustomersScreenProps> = ({
  workspaceId,
  getCustomerList,
}) => {
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [customerList, setCustomerList] = useState<Customer[]>([]);
  const appliedFilters = useAppSelector(getAppliedFilters);

  console.log(appliedFilters, 'appliedFilters');

  // const customerState = useAppSelector(getCustomerState);
  // const searchList =
  //   customerState.searchedCustomer &&
  //   Object.values(customerState?.searchedCustomer);

  // const customerList = Object.values(customerState?.data);

  // const customerList = data.slice(
  //   startRecord - 1,
  //   Math.ceil(endRecord / 20) * 20
  // );

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  React.useEffect(() => {
    buildData();
  }, [pageNo, appliedFilters]);

  const buildData = async () => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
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
    const response = await getCustomerList(payloadObj);

    if (response) {
      setIsLoading(false);
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      setTotalCount(response?.totalCount);
      setCustomerList(response?.records);
    }
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <View style={{ height: '7%', flexDirection: 'row', zIndex: 9999 }}>
        <CustomerFilters
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          startRecord={startRecord}
          endRecord={endRecord}
          totalRecords={totalCount}
        />
      </View>
      <AppliedSmartFilterView />
      {isLoading ? (
        <View style={{ flex: 1, height: '100vh' }}>
          <ActivityIndicator
            color={'#9295A5'}
            animating
            size={'large'}
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          />
        </View>
      ) : (
        <>
          {/* <AppliedSmartFilterView/> */}
          <View
            style={{
              display: 'flex',
              width: '100%',
              height: '95%',
            }}
          >
            <CustomersData customersList={customerList} />
          </View>
        </>
      )}
    </LinearGradient>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId,
  };
};

const mapDispatchToProps = {
  getCustomerList: customerOperations.getCustomerList,
};

export const CustomersScreen = connect(
  mapStateToProps,
  mapDispatchToProps
)(Customers);
