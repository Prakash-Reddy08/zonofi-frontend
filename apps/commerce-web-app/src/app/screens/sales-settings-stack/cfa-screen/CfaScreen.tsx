import { LinearGradientCard, Pagination, ThemeContext } from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import // CfaList,
// CfaDetailsDrawer,
// UpdateProps,
'@zonofi/commerce-sales-settings-stack';
import { CustomHeader, FloatingNav } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  Location,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import {
  CfaDetailsDrawer,
  CfaList,
  UpdateProps,
} from '@zonofi/commerce-masters-stack';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  // const pageSize = 20;
  const [pageDetails, setPageSize] = useState(20);
  const [searchTerm, setSearchTerm] = useState('');

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    fetch({ workspaceId: workspaceId, pageNo: pageNo, pageSize: pageDetails });
  }, [workspaceId, pageDetails, pageNo]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
    }
  }, [response, pageDetails, pageNo]);

  const onOpenDrawer = (obj: UpdateProps) => {
    setOpen(true);
    setSelectedId(obj.id);
    setCfaCode(obj.cfaCode);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
    fetch({ workspaceId: workspaceId });
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      <View style={{ zIndex: 99999, marginTop: hp(1) }}>
        <CustomHeader
          heading={'CFA'}
          includeFilter={true}
          includePagination={true}
          includeSearch={true}
          startRecord={response.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response?.data?.totalRecords ?? 0}
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          listInputItemOptions={[]}
          onSelect={onSelectPage}
          data={data}
          searchText={searchTerm}
          setSearchText={setSearchTerm}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          justifyContent: 'space-between',
          width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 10,
        }}
      >
        {/* <View style={{ alignItems: 'flex-end' }}>
          <Pagination
            startRecord={response.data?.startRecord}
            endRecord={response.data?.endRecord}
            totalRecords={response.data?.totalRecords}
            pageNo={pageNo}
            lastPage={Math.ceil(response.data?.totalRecords / pageSize)}
          />
        </View> */}
        {/* <CfaList onOpenDrawer={onOpenDrawer} data={data} /> */}
        {/* <FloatingNav
          onPress={() => {
            onOpenDrawer({id: '', cfaCode: ''});
          }}
        /> */}
        <View style={{ height: '93%' }}>
          <CfaList onOpenDrawer={onOpenDrawer} data={data} />
        </View>
      </LinearGradientCard>
      {/* <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      /> */}
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </LinearGradient>
  );
};
