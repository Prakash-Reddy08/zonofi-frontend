/* eslint-disable-next-line */
import React, { useContext, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { View, Modal, Image } from 'react-native';
import 'react-modern-drawer/dist/index.css';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useLazyGetSchemeQuery,
  GetScheme,
} from '@zonofi/seller-rtk-store';
import {
  DrawerTab,
  SVGS,
  TabNavigator,
  TabBarItem,
} from '@zonofi/commerce-design-system';
import SchemeDrawerHeader from '../scheme-drawer-header/scheme-drawer-header';
import SchemeDetails from '../scheme-details/scheme-details';
import SchemeCfaList from '../scheme-cfa-list/scheme-cfa-list';
import { useRoute } from '@react-navigation/native';

export interface SchemeDetailsDrawerProps {
  open: boolean;
  schemeId: number;
  onClose: () => void;
}

export const SchemeDetailsDrawer: React.FC<SchemeDetailsDrawerProps> = ({
  open,
  schemeId,
  onClose,
}) => {
  const [fetch, response] = useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsBySKUIdsMutation();
  const currentTheme = useContext(ThemeContext);
  const [data, setData] = useState<GetScheme>();
  const { theme } = currentTheme;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const route = useRoute();
  const cfaView = principalWorkspaceDetails.isCfa;

  React.useEffect(() => {
    //TODO : Clean up needed
    if (response?.isSuccess) {
      response?.data?.skusX &&
        fetchXSKUs({
          body: {
            skuCodes: [response?.data?.skusX],
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
    }
  }, [response]);

  React.useEffect(() => {
    if (response?.data && responseXSKUs?.data) {
      setData({
        productVariantId: responseXSKUs?.data[0]?.productVariants[0]?.id,
        selectedOrder: responseXSKUs?.data[0]?.productVariants[0],
        name: response?.data?.title,
        startsAt: response?.data?.startsAt ?? '-',
        endsAt: response?.data?.endsAt ?? '-',
        minimumQty:
          responseXSKUs?.data[0]?.productVariants[0]?.minOrderQty ?? '-',
        maximumQty:
          responseXSKUs?.data[0]?.productVariants[0]?.maxOrderQty ?? '-',
        freeQty: response?.data?.qtyY ?? '-',
        discountPercentage: response?.data?.discountPercentage,
        sku: response?.data?.skusX[0],
        qtyX: response?.data?.qtyXFrom,
        qtyY: response?.data?.qtyY,
        promotionCode: response?.data?.promotionCode,
        couponCode: response?.data?.couponCode,
        perCustomerUsageLimit: data?.perCustomerUsageLimit ?? '-',
        enabled: response?.data?.enabled,
        promotionType: response?.data?.promotionType,
        id: response?.data?.id,
        packSize: responseXSKUs?.data[0]?.productVariants[0]?.packSize ?? 0,
        baseUom: responseXSKUs?.data[0]?.productVariants[0]?.baseUom ?? '-',
        boxQty: responseXSKUs?.data[0]?.productVariants[0]?.packingInfo ?? '-',
        pts: response?.data?.pts ?? '-',
        ptr: responseXSKUs?.data[0]?.productVariants[0]?.PTR ?? 0,
        mrp: responseXSKUs?.data[0]?.productVariants[0]?.MRP ?? '-',
        upc: responseXSKUs?.data[0]?.productVariants[0].upcCode ?? '-',
        cfaDetails: response?.data?.cfaDetails ?? [],
        schemeMinQty: response?.data?.minimumQty ?? 0,
        schemeMaxQty: response?.data?.maximumQty ?? 0,
        isExclusive:
          response.data?.slabs[0].args.find((x) => x.name === 'type')?.value ===
          '2',
        slabs: response?.data?.slabs,
      });
    }
  }, [response, responseXSKUs]);

  React?.useEffect(() => {
    if (principalWorkspaceDetails?.sellerId && schemeId) {
      fetch({
        principalWorkspaceId: principalWorkspaceDetails?.sellerId,
        id: schemeId,
      });
    }
  }, [principalWorkspaceDetails?.sellerId, schemeId]);

  const tabs: TabBarItem[] = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? (
              <Image source={{ uri: SVGS.DetailsGreen }} />
            ) : (
              <Image source={{ uri: SVGS.Details }} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          {data && (
            <SchemeDetails
              schemeDetails={data}
              isPrincipal={principalWorkspaceDetails.type === 'S'}
              isCfa={cfaView} 
            />
          )}
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={
            focus ? (
              <Image source={{ uri: SVGS.CFAGreen }} />
            ) : (
              <Image source={{ uri: SVGS.CFA }} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginHorizontal: '2%' }}>
          <SchemeCfaList
            data={data && data?.cfaDetails ? data.cfaDetails : []}
            isLoading={false}
          />
        </View>
      ),
    },
  ];

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={
          // styles.drawer,
          {
            backgroundColor: theme.drawer.background,
            width: '35%',
          }
        }
        overlayOpacity={0.5}
      >
        {response?.isLoading || responseXSKUs?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View
            style={{
              flex: 1,
              height: '100%',
              paddingBottom: '2%',
              // paddingHorizontal: '2%',
            }}
          >
            <SchemeDrawerHeader
              closeDrawer={onClose}
              schemeName={response?.data?.sku[0] || ''}
              startsAt={response?.data?.startsAt}
              endsAt={response?.data?.endsAt}
              schemeDetails={response?.data}
            />
            {principalWorkspaceDetails.type === 'S' ? (
              <TabNavigator TabList={tabs} />
            ) : (
              <View style={{ marginTop: '2%' }}>
                {data && (
                  <SchemeDetails schemeDetails={data} isPrincipal={false}  isCfa={cfaView} />
                )}
              </View>
            )}
          </View>
        )}
      </Drawer>
    </Modal>
  );
};

export default SchemeDetailsDrawer;
