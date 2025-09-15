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
  useLazyGetCustomersByParamsQuery,
  ProductVariants,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import SchemeCfaList from '../scheme-cfa-list/scheme-cfa-list';
import { SchemeDrawerHeader } from './Components/scheme-drawer-header';
import { SchemeDetailsList } from './Components/SchemeDetailsList';
import { SchemeProductDetails } from './Components/SchemeProductDetails';
import { SchemeDetailsApplied } from './Components/scheme-details-applied';

export interface SchemeDetailsDrawerProps {
  open: boolean;
  schemeId: number;
  onClose: () => void;
  onClickEdit?: (id: number) => any;
}

export const SchemeDetailsDrawer: React.FC<SchemeDetailsDrawerProps> = ({
  open,
  schemeId,
  onClose,
  onClickEdit,
}) => {
  const defaultScheme: GetScheme = {
    productVariantId: 0,
    selectedOrder: {} as ProductVariants,
    startsAt: '',
    endsAt: '',
    couponCode: null,
    perCustomerUsageLimit: null,
    name: '',
    enabled: false,
    promotionType: null,
    sku: '',
    id: 0,
    packSize: 0,
    baseUom: null,
    boxQty: '',
    pts: 0,
    ptr: 0,
    mrp: null,
    upc: null,
    maximumQty: 0,
    cfaDetails: [],
    schemeMinQty: 0,
    schemeMaxQty: 0,
    isExclusive: false,
    customersRes: [],
    schemeappliedStatus: '',
    slabs: [],
    promotionCode: null,
  };
  const [fetch, response] = useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsListMutation();
  const [fetchCustomerList, fetchCustomerResponse] =
    useLazyGetCustomerListQuery();
  const currentTheme = useContext(ThemeContext);
  const [data, setData] = useState<GetScheme>(defaultScheme);
  const { theme } = currentTheme;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  // const cfaView = principalWorkspaceDetails.isCfa;

  React.useEffect(() => {
    if (!response?.isSuccess || !response.data) return;

    const { skusX, customerCodes } = response.data;

    // Fetch X SKUs if available
    if (skusX?.length > 0) {
      fetchXSKUs({
        workspaceId: principalWorkspaceDetails.sellerId,
        body: {
          skuCode: skusX[0],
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

    // Fetch customer if 'All' is not the only code
    const validCustomerCodes = customerCodes ?? [];
    if (validCustomerCodes[0] !== 'ALL') {
      const payloadObj = {
        workspaceId: principalWorkspaceDetails.sellerId,
        pageNo: 1,
        pageSize: 10,
        customerCodes: validCustomerCodes,
      };
      fetchCustomerList(payloadObj);
    }
  }, [response, principalWorkspaceDetails]);

  React.useEffect(() => {
    if (fetchCustomerResponse?.isSuccess) {
      const customers = fetchCustomerResponse?.data?.customers;
      const updateCustomers = customers?.map((each) => {
        return {
          companyName: each?.companyName || each?.name || '',
          customerCode: each?.distributorCode || '',
          mobileNo: each?.phone,
        };
      });

      setData(
        (prev) =>
          ({
            ...(prev ?? {}),
            customersRes: updateCustomers,
          }) as GetScheme
      );
    }
  }, [fetchCustomerResponse]);

  React.useEffect(() => {
    if (response?.data && responseXSKUs?.data?.products) {
      const scheme = response?.data;
      const product = responseXSKUs?.data?.products[0]?.productVariants[0];
      setData({
        productVariantId: product?.id,
        selectedOrder: product,
        productImageLink: product?.assets?.[0]?.redirectUrl,
        name: scheme?.title,
        category: product?.categories?.[0]?.categoryName,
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
        ptr: scheme?.ptr ?? 0,
        mrp: scheme?.mrp ? scheme?.mrp : '-',
        upc:
          product?.upcCode !== '' && product?.upcCode ? product?.upcCode : '-',
        cfaDetails: scheme?.cfaResponse ?? [],
        schemeMinQty: scheme?.minimumQty ?? 0,
        schemeMaxQty: scheme?.maximumQty ?? 0,
        isExclusive:
          scheme?.slabs?.[0].args.find((x) => x?.name === 'type')?.value ===
          '2',
        slabs: scheme?.slabs,
        customersRes: data?.customersRes ? data?.customersRes : [],
        segments: scheme?.product?.segments ?? [],
        schemeappliedStatus:
          (scheme?.cfaResponse ?? [])?.length > 0
            ? 'SelectedCfa'
            : scheme?.customerCodes?.[0] === 'ALL'
              ? 'AllCustomers'
              : 'SelectedCustomers',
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

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          setData((prev) => {
            return {
              ...prev,
              schemeappliedStatus: '',
            };
          });
          onClose();
        }}
        direction="right"
        style={{
          backgroundColor: '#ECF2F7',
          width: '28%',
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
              schemeName={response?.data?.name}
              schemeDetails={response?.data}
              editScheme={onClickEdit}
            />
            <div
              style={{
                overflowY: 'scroll',
              }}
            >
              <SchemeDetailsList schemeDetails={data} />
              <SchemeProductDetails schemeDetails={data} />
              <SchemeDetailsApplied schemeDetails={data} />
            </div>
            {/* {principalWorkspaceDetails.type === 'S' ? (
              <TabNavigator TabList={tabs} />
            ) : (
              data && (
                <de
                  schemeDetails={data}
                  isPrincipal={false}
                  isCfa={cfaView}
                />
              )
            )} */}
          </>
        )}
      </Drawer>
    </Modal>
  );
};

export default SchemeDetailsDrawer;
