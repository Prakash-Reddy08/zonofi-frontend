import { SVGS, DrawerHeader } from '@zonofi/commerce-design-system';
import {
  CfaUpdateRequest,
  CfaCustomerData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetCfaAndDivisionCustomersQuery,
  useLazyGetLocationDetailsByIdQuery,
  CFAPriceList,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  ThemeContext,
  TabNavigator,
  DrawerTab,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, Text, View } from 'react-native';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import CfaDetails from '../cfa-details/cfa-details';

/* eslint-disable-next-line */
export interface CfaDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
  cfaCode: string;
}

const emptyState: CfaUpdateRequest & { priceLists: CFAPriceList[] } = {
  fulfillmentLocationCode: '',
  fulfillmentAddress: '',
  GSTNumber: '',
  postalCode: '',
  businessPan: '',
  stateId: '',
  supplierName: '',
  country: '',
  workspaceId: '',
  city: {
    id: '',
    cityCode: '',
    name: '',
    isoCode: '',
  },
  state: {
    id: '',
    name: '',
    stateCode: '',
    isoCode: '',
    gstStatecode: '',
  },
  numberOfCustomers: 0,
  numberOfDivisions: 0,
  email: '',
  phone: '',
  priceLists: [],
  priceListCode: '',
};

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
  open,
  onClose,
  locationId,
  cfaCode,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedTab, setSelectedTab] = useState(0);
  const [fetch, response] = useLazyGetLocationDetailsByIdQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [details, setDetails] = useState<
    CfaUpdateRequest & { priceLists: CFAPriceList[] }
  >(emptyState);
  const [fetchCfaAndDivisionCustomers, cfaAndDivisionCustomers] =
    useLazyGetCfaAndDivisionCustomersQuery();
  const [customerData, setCustomersData] = useState<CfaCustomerData[]>([]);

  const closeDrawer = () => {
    setSelectedTab(0);
    onClose();
  };

  useEffect(() => {
    if (!_.isEmpty(locationId)) {
      if (selectedTab === 0) {
        fetch({ cfaId: locationId, workspaceId: workspaceId });
      } else if (selectedTab === 1) {
        fetchCfaAndDivisionCustomers({
          workspaceId: workspaceId,
          fullFillmentLocationId: locationId,
        });
      }
    }
  }, [locationId, selectedTab, workspaceId]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setDetails({
        fulfillmentLocationId: response?.data?.cfa?.id,
        fulfillmentLocationCode: response?.data?.cfa?.fulfillmentLocationCode,
        fulfillmentAddress: response?.data?.cfa?.fulfillmentAddress,
        GSTNumber: response?.data?.cfa?.GSTNumber,
        postalCode: response?.data?.cfa?.postalCode,
        businessPan: response?.data?.cfa?.businessPan,
        stateId: response?.data?.cfa?.stateId,
        supplierName: response?.data?.cfa?.supplierName,
        country: response?.data?.cfa?.country,
        workspaceId: response?.data?.cfa?.workspaceId,
        city: {
          id: response?.data?.cfa?.city?.id ?? '',
          cityCode: response?.data?.cfa?.city?.cityCode ?? '',
          name: response?.data?.cfa?.cityName ?? '',
          isoCode: response?.data?.cfa?.city?.isoCode ?? '',
        },
        state: {
          id: response?.data?.cfa?.state?.id ?? '',
          name: response?.data?.cfa?.state?.name ?? '',
          stateCode: response?.data?.cfa?.state?.stateCode ?? '',
          isoCode: response?.data?.cfa?.state?.isoCode ?? '',
          gstStatecode: response?.data?.cfa?.state?.gstStatecode ?? '',
        },
        numberOfCustomers: response?.data?.cfa?.numberOfCustomers ?? 0,
        numberOfDivisions: response?.data?.cfa?.numberOfDivisions ?? 0,
        physicalAddress: response?.data?.cfa?.physicalAddress ?? {
          address1: '',
        },
        email: response?.data?.cfa?.email ?? '-',
        phone: response?.data?.cfa?.phone ?? '-',
        priceListCode:
          response?.data?.cfa?.priceLists?.find((x) => x?.isActive)?.code ?? '',
        priceLists: response?.data?.cfa?.priceLists ?? [],
      });
    }
  }, [response]);

  useEffect(() => {
    if (cfaAndDivisionCustomers.isSuccess && cfaAndDivisionCustomers.data) {
      setCustomersData(
        cfaAndDivisionCustomers.data.customers?.map((x, i) => {
          return {
            id: x?.id ?? `${i}`,
            customerCode: x?.customerDetails?.distributorCode ?? '-',
            customerName: x?.customerDetails?.companyName ?? '-',
            mobile: x?.phone ?? '',
            divisions: x?.divisions.map((y) => ({ id: y?.id, name: y?.name })),
          };
        })
      );
    }
  }, [cfaAndDivisionCustomers]);

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '5%' }}>
          <CfaDetails locationId={locationId} details={details} />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Customer"
          icon={
            focus ? (
              <img src={SVGS.UserGreen} />
            ) : (
              <img src={SVGS.DefaultUser} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ zIndex: 0 }}>
          <CfaCustomerList
            data={customerData}
            isLoading={cfaAndDivisionCustomers?.isFetching}
          />
        </View>
      ),
    },
  ];

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        <View style={{ backgroundColor: theme.drawer.header }}>
          <DrawerHeader header={details?.supplierName} onClose={closeDrawer} />
        </View>
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.drawer.background,
            },
          ]}
        >
          <View>
            {!_.isEmpty(locationId) ? (
              <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
            ) : (
              <View>
                <Text
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 14,
                    color: colors.manatee.color,
                    paddingHorizontal: '2%',
                    paddingVertical: '1%',
                  }}
                >
                  CFA Information
                </Text>
              </View>
            )}
          </View>
        </View>
      </Drawer>
    </Modal>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  drawer: {
    width: '35%',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    width: '100%',
    height: '80%',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%', marginTop: -14 },
  divider: {
    backgroundColor: colors.davysGrey.primary,
    height: 1,
    marginVertical: 20,
  },
});

export default CfaDetailsDrawer;
