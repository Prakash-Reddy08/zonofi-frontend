import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import {
  ListInputItemOptions,
  addListInputItems,
  dispatch,
  getCompanyCodeMap,
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useLazyFilterCustomerListQuery,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
  useLazyGetUserV2Query,
} from '@zonofi/seller-rtk-store';
import { formatDate } from '../Dashboards';
import { GaugeChart, OTIFChart, ReceiveOrderChart } from '../Dashboards';
import { AppliedSmartFilterView } from '@zonofi/seller-design-system';

import { SalesReportHeader } from './SalesReportHeader';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
const SalesReport = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchCfas] = useLazyGetAllLocationsQuery();
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCustomers] = useLazyFilterCustomerListQuery();
  const [getUserInfo, getUserInfoResponse] = useLazyGetUserV2Query();
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const companyCodeMap = useAppSelector(getCompanyCodeMap);

  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);

  const loggedInUserType = useGetLoggedInUserType();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const id = !_.isEmpty(selectedPrincipal?.id)
    ? selectedPrincipal?.id
    : selectedLinkedWorkSpace.id;
  const linkedWorkspace = linkedWorkSpaces?.find((x) => x.id === id);
  const companyName = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.spaceName
    : linkedWorkspace?.spaceName;

  console.log('selectedPrincipal', selectedPrincipal?.id);

  useEffect(() => {
    if (loggedInUserType === 'distributor') {
      linkedWorkSpaces.map((lw) => {
        fetchLedgerDetails({
          sellerWorkspaceId: lw.principalWorkspaceId,
          inviteId: lw?.inviteId,
          startDate: formatDate(
            new Date(moment().subtract(1, 'months').format('YYYY-MM-DD'))
          ),
          endDate: formatDate(new Date(moment().format('YYYY-MM-DD'))),
          includeOpeningBalance: true,
          includeCredit: true,
        });
      });
    }
  }, []);

  useEffect(() => {
    if (loggedInUserType !== 'distributor') {
      fetchCfas({
        workspaceId: workspaceId,
      });
      fetchDivisions({
        workspaceId: workspaceId,
        dispatchFilter: true,
        eitherOr: true,
      });
      fetchCustomers({ workspaceId, dispatchFilter: true, eitherOr: true });
    }
  }, []);

  useEffect(() => {
    if (loggedInUserType === 'distributor') {
      getUserInfo({
        sellerWorkspaceId: !_.isEmpty(selectedPrincipal.sellerId)
          ? selectedPrincipal.sellerId
          : selectedLinkedWorkSpace.principalWorkspaceId,
        includeCFA: true,
      });
    }
  }, [selectedPrincipal.sellerId]);

  useEffect(() => {
    if (getUserInfoResponse?.isSuccess && loggedInUserType === 'distributor') {
      const mapDataToInputItems = (data: any, idKey: any, valueKey: any) =>
        data?.map((x: any) => ({
          id: x[idKey],
          value: x[valueKey],
          selected: false,
        }));
      const cfaInputItems = mapDataToInputItems(
        getUserInfoResponse.data?.customerCFADivisions,
        'id',
        'name'
      )?.filter((x: any) => x.value);
      dispatch(
        addListInputItems({
          inputItems: cfaInputItems,
          key: ListInputItemOptions.cfa,
        })
      );
      const divisionInputItems = mapDataToInputItems(
        getUserInfoResponse?.data?.customerCFADivisions[0]?.divisions,
        'id',
        'name'
      )?.filter((x: any) => x.value);
      dispatch(
        addListInputItems({
          inputItems: divisionInputItems,
          key: ListInputItemOptions.divisions,
        })
      );
    }
  }, [getUserInfoResponse, loggedInUserType]);

  return (
    <>
      <SalesReportHeader
        linkedWorkSpaces={linkedWorkSpaces}
        customerName={workspaceData.spaceName}
        selectedLinkedWorkSpace={selectedLinkedWorkSpace}
      />

      <View
        style={[
          styles.filtersContainer,
          {
            backgroundColor: theme.enableEdit
              ? theme.header.primary
              : theme.primary,
          },
        ]}
      >
        <AppliedSmartFilterView />
      </View>
      <ScrollView>
        <View
          style={{
            width: '100%',
            paddingHorizontal: 15,
            paddingTop: 7,
            paddingBottom: 15,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 16,
              flexDirection: 'row',
              maxWidth: '100vw',
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
            }}
          >
            <OTIFChart
              companyName={companyName}
              companyCodeMap={companyCodeMap}
            />
            <GaugeChart
              companyName={companyName}
              companyCodeMap={companyCodeMap}
            />
            <ReceiveOrderChart
              companyName={companyName}
              companyCodeMap={companyCodeMap}
            />
          </div>
        </View>
      </ScrollView>
    </>
  );
};
const styles = StyleSheet.create({
  gradientContainer: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  headerContainer: {
    height: '8.75%',
    zIndex: 9999,
  },
  container: { paddingVertical: '1%', paddingHorizontal: '2%' },
  section: { paddingTop: '1%', paddingBottom: '1%' },
  filtersContainer: {
    paddingLeft: 5,
    borderRadius: 6,
    borderTopWidth: 0,
    borderColor: '#DFE0E0',
    marginTop: 10,
    marginBottom: -4,
    marginHorizontal: 16,
  },
  heading: {
    fontFamily: 'Fira Sans',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: '1%',
  },
  button: {
    width: '32%',
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingVertical: '1.5%',
  },
  buttonText: { fontFamily: 'Fira Sans', fontSize: 14, color: '#FFFFFF' },
});

export default SalesReport;
