import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import {
  getAppliedFilters,
  getWorkspace,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { GaugeChart, OTIFChart, ReceiveOrderChart } from '../Dashboards';
import { AppliedSmartFilterView } from '@zonofi/seller-design-system';

import { SalesReportHeader } from './SalesReportHeader';
const SalesReport = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchCfas] = useLazyGetAllLocationsQuery();
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const workspaceId = useAppSelector(getWorkspace).id;
  const appliedFilters = useAppSelector(getAppliedFilters);

  useEffect(() => {
    fetchCfas({
      workspaceId: workspaceId,
    });
    fetchDivisions({
      workspaceId: workspaceId,
      dispatchFilter: true,
      eitherOr: true,
    });
  }, []);


  return (
    <ScrollView>
      {/* <View style={{ width: '100%', padding: 15 }}>
        <Text
          style={[
            {
              paddingVertical: 20,
              paddingHorizontal: 10,
              textAlign: 'center',
              color: '#FF0000',
              backgroundColor: '#FFD9D9',
              borderRadius: 4,
            },
            { ...theme.fontConfig.semiBold, fontSize: 16 },
          ]}
        >
          The reports presented here are generated using sample data and do not
          reflect real results. Our team is actively working on this to make
          them available in live mode shortly.
        </Text>
      </View> */}
      <SalesReportHeader />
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

      <View
        style={{
          width: '100%',
          padding: 15,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'grid',
            gap: 16,
            gridTemplateColumns: '1fr 1fr',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          <OTIFChart />
          <GaugeChart />
          <ReceiveOrderChart />
        </div>
      </View>
    </ScrollView>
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
    borderTopWidth:0,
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
