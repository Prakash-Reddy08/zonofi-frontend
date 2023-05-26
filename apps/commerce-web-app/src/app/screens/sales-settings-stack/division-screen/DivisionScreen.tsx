import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import {
  // DivisionList,
  DivisionDetailsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import {
  CustomHeader,
  EmptyView,
  FloatingNav,
  SVGS,
} from '@zonofi/commerce-design-system';
import {
  dispatch,
  Division,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  updatePaginationKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { DivisionList } from '@zonofi/commerce-masters-stack';
import { View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const DivisionScreen: React.FC = () => {
  // const [open, setOpen] = useState(false);
  // const [selectedId, setSelectedId] = useState('');
  const [fetch, response] = useLazyGetDivisionsQuery();
  const [search, searchResponse] = useLazyGetDivisionsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Division[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [searchTerm, setSearchTerm] = useState('');

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    fetch({ workspaceId: workspaceId, pageSize: pageDetails, pageNo: pageNo });
  }, [workspaceId, pageDetails, pageNo]);
  useEffect(() => {
    search({ workspaceId: workspaceId, searchKey: searchTerm });
  }, [workspaceId, searchTerm]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data.divisions);
    }
  }, [response]);
  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    setPageNo(1);
  }, [pageDetails]);
  // const onOpenDrawer = (id: string) => {
  //   setSelectedId(id);
  //   setOpen(true);
  // };

  // const onCloseDrawer = () => {
  //   setSelectedId('');
  //   setOpen(false);
  //   fetch({ workspaceId: workspaceId });
  // };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      {/* <View style={{ zIndex: 99999, marginTop: hp(1) }}>
        <CustomHeader
          heading={'Divisions'}
          includeFilter={response?.data?.totalRecords > 0}
          includePagination={response?.data?.totalRecords > 0}
          includeSearch={response?.data?.totalRecords > 0}
          startRecord={response.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response?.data?.totalRecords ?? 0}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          setPageNo={setPageNo}
          pageNo={pageNo}
          listInputItemOptions={[]}
          onSelect={onSelectPage}
          data={searchResponse?.data?.divisions}
          searchText={searchTerm}
          setSearchText={setSearchTerm}
        />
      </View> */}
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          // justifyContent: 'space-between',
          width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 20,
        }}
      >
        {/* <DivisionList onOpenDrawer={onOpenDrawer} data={data} /> */}
        <View style={{ zIndex: 99999 }}>
          <CustomHeader
            heading={'Divisions'}
            includeFilter={true}
            includePagination={true}
            includeSearch={true}
            startRecord={response.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            totalRecords={response?.data?.totalRecords ?? 0}
            lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
            setPageNo={setPageNo}
            pageNo={pageNo}
            listInputItemOptions={[]}
            onSelect={onSelectPage}
            data={searchResponse?.data?.divisions}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            pageDetails={pageDetails}
          />
        </View>
        {response?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ height: '86%' }}>
            {response?.data?.totalRecords > 0 ? (
              <DivisionList data={data} />
            ) : (
              <EmptyView
                image={SVGS.NoCFA}
                header={'No Divisions Available.'}
                subHeader={''}
              />
            )}
          </View>
        )}
        {/* <FloatingNav
          onPress={() => {
            onOpenDrawer('');
          }}
        /> */}
      </LinearGradientCard>
      {/* <DivisionDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        divisionId={selectedId}
      /> */}
    </LinearGradient>
  );
};
