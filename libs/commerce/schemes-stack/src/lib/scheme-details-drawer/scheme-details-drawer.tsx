import React, { useContext, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { View, Modal, Image } from 'react-native';
import 'react-modern-drawer/dist/index.css';
import {
  LoadingSpinner,
  ThemeContext,
  DrawerTab,
  TabNavigator,
  TabBarItem,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetSchemeQuery,
  GetScheme,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import SchemeDrawerHeader from '../scheme-drawer-header/scheme-drawer-header';
import SchemeDetails from '../scheme-details/scheme-details';
import SchemeCfaList from '../scheme-cfa-list/scheme-cfa-list';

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
  const [fetchXSKUs, responseXSKUs] = useGetProductsListMutation();
  const currentTheme = useContext(ThemeContext);
  const [data, setData] = useState<GetScheme>();
  const { theme } = currentTheme;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const cfaView = principalWorkspaceDetails.isCfa;

  React.useEffect(() => {
    //TODO : Clean up needed
    if (response?.isSuccess) {
      response?.data?.skusX &&
        fetchXSKUs({
          workspaceId: principalWorkspaceDetails.sellerId,
          body: {
            skuCode: response?.data?.skusX[0],
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
          },
          params: {
            pageNo: 1,
            pageSize: 10,
            customerId: principalWorkspaceDetails?.inviteId,
          },
        });
    }
  }, [response]);

  React.useEffect(() => {
    if (response?.data && responseXSKUs?.data?.products) {
      const scheme = response?.data;
      const product = responseXSKUs?.data?.products[0]?.productVariants[0];
      setData({
        productVariantId: product?.id,
        selectedOrder: product,
        name: scheme?.title,
        startsAt: scheme?.startsAt ?? '-',
        endsAt: scheme?.endsAt ?? '-',
        minimumQty: product?.minOrderQty ?? '-',
        maximumQty: product?.maxOrderQty ?? '-',
        freeQty: scheme?.qtyY ?? '-',
        discountPercentage: scheme?.discountPercentage,
        sku: scheme?.skusX[0],
        qtyX: scheme?.qtyXFrom,
        qtyY: scheme?.qtyY,
        promotionCode: scheme?.promotionCode,
        couponCode: scheme?.couponCode,
        perCustomerUsageLimit: data?.perCustomerUsageLimit ?? '-',
        enabled: scheme?.enabled,
        promotionType: scheme?.promotionType,
        id: scheme?.id,
        packSize: product?.packSize ?? 0,
        baseUom:
          product?.baseUom !== '' && product?.baseUom ? product?.baseUom : '-',
        boxQty: product?.packingInfo ?? '-',
        pts: scheme?.pts ?? '-',
        ptr: product?.PTR ?? 0,
        mrp: product?.MRP ? product?.MRP : '-',
        upc:
          product?.upcCode !== '' && product?.upcCode ? product?.upcCode : '-',
        cfaDetails: scheme?.cfaResponse ?? [],
        schemeMinQty: scheme?.minimumQty ?? 0,
        schemeMaxQty: scheme?.maximumQty ?? 0,
        isExclusive:
          scheme?.slabs[0].args.find((x) => x.name === 'type')?.value === '2',
        slabs: scheme?.slabs,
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
        <>
          {data && (
            <SchemeDetails
              schemeDetails={data}
              isPrincipal={principalWorkspaceDetails.type === 'S'}
              isCfa={cfaView}
            />
          )}
        </>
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
        <SchemeCfaList
          data={data && data?.cfaDetails ? data.cfaDetails : []}
          isLoading={false}
        />
      ),
    },
  ];

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.5}
      >
        {response?.isLoading || responseXSKUs?.isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <LoadingSpinner size={'large'} />
          </View>
        ) : response?.isError ? (
          <span
            style={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              ...theme.fontConfig.regular,
            }}
          >
            Something went wrong!
          </span>
        ) : (
          <>
            <SchemeDrawerHeader
              closeDrawer={onClose}
              schemeName={response?.data?.promotionCode || ''}
              startsAt={response?.data?.startsAt}
              endsAt={response?.data?.endsAt}
              schemeDetails={response?.data}
            />
            {principalWorkspaceDetails.type === 'S' ? (
              <TabNavigator TabList={tabs} />
            ) : (
              data && (
                <SchemeDetails
                  schemeDetails={data}
                  isPrincipal={false}
                  isCfa={cfaView}
                />
              )
            )}
          </>
        )}
      </Drawer>
    </Modal>
  );
};

export default SchemeDetailsDrawer;
