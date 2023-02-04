import React, {useState, useEffect} from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { 
  SalesHeader, 
  CustomersData, 
  CustomerFilters,
} from '@zonofi/seller-components';
import { connect } from 'react-redux';
import {View} from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

import {
  userOperations,
  useAppSelector,
  customerOperations,
  getCustomerState,
  getAppliedFilters,
} from '@zonofi/seller-store';
import { AppliedSmartFilterView } from 'libs/seller/components/src/lib/SmartFilter';

interface CustomersScreenProps  {
 workspaceId: string,
 getCustomerList: any,
 getCustomerSearchList: any,
}


const Customers: React.FC<CustomersScreenProps> = ({
  workspaceId, 
  getCustomerList,
  getCustomerSearchList,
}) => {

  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [filteredCustomersList, setFilteredCustomersList] = useState<any>()

  const appliedFilters = useAppSelector(getAppliedFilters);


  const customerState = useAppSelector(getCustomerState);
  
  const data = Object.values(customerState?.data)

  const customerList = data.slice(
    startRecord - 1,
    Math.ceil(endRecord / 20) * 20
  );


  const buildSearchData = async () => {
    setIsLoading(true);
    const customerIds = appliedFilters?.listInputItem?.['customers'].map((x) => x.id)
    const customerCode = appliedFilters?.stringInputItem?.['customerCode']
    let payloadObj: any = {
      workspaceId: workspaceId,
    };

    if (customerIds?.length > 0) {
      payloadObj = {...payloadObj, inviteIds: customerIds };
    }
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    const response = await getCustomerSearchList(payloadObj);
      if (response) {
        setIsLoading(false);
        setFilteredCustomersList(response?.payload?.records)
      }
  }

  useEffect(() => {
    if (appliedFilters) {
      buildSearchData()
    }
  },[appliedFilters])

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  React.useEffect(() => {
    buildData();
  }, [pageNo]);

  const buildData = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
    };
    const response = await getCustomerList(payloadObj);
    if (response) {
      setIsLoading(false);
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      setTotalCount(response?.totalCount);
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
      <View style={{height: '8%', flexDirection: 'row', zIndex: 9999}}>
        <SalesHeader />
        <CustomerFilters
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          startRecord={startRecord}
          endRecord={endRecord}
          totalRecords={totalCount}
        />
      </View>
      {isLoading ? (
        <View style={{ flex: 1, height: '100vh' }}>
          <ActivityIndicator
              color={'#9295A5'}
              animating
              size={'large'}
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
          />
        </View>
      ) : (
        <>
         <AppliedSmartFilterView/>
          <View
            style={{
              display: 'flex', 
              width: '100%', 
              height:  '95%',
            }}
          >
            <CustomersData customersList={
              filteredCustomersList ? filteredCustomersList : customerList}/>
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
  getCustomerSearchList: customerOperations.getCustomerSearchList,
};

export const CustomersScreen =  connect(mapStateToProps, mapDispatchToProps)(Customers);
