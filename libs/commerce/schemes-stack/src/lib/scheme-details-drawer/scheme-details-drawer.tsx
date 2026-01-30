import React, { useContext, useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import { View } from 'react-native';
import {
  LoadingSpinner,
  ThemeContext,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetSchemeQuery,
  GetScheme,
  ProductVariants,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { SchemeDrawerHeader } from './Components/scheme-drawer-header';
import { SchemeDetailsList } from './Components/SchemeDetailsList';
import { SchemeProductDetails } from './Components/SchemeProductDetails';
import { SchemeDetailsApplied } from './Components/scheme-details-applied';

export interface SchemeDetailsDrawerProps {
  open: boolean;
  schemeId: number;
  onClose: () => void;
  onClickEdit?: (id: number) => any;
  onClickDelete?: (id: number) => any;
}

export const SchemeDetailsDrawer: React.FC<SchemeDetailsDrawerProps> = ({
  open,
  schemeId,
  onClose,
  onClickEdit,
  onClickDelete,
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
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#ECF2F7',
          width: '28%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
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
              flex: 1,
            }}
          >
            <SchemeDetailsList schemeDetails={data} />
            <SchemeProductDetails schemeDetails={data} />
            <SchemeDetailsApplied schemeDetails={data} />
          </div>
          {(onClickEdit || onClickDelete) && (
            <div
              style={{
                display: 'flex',
                gap: '12px',
                padding: '16px 24px',
                borderTop: '1px solid #d9d9d9',
                backgroundColor: '#fff',
              }}
            >
              {onClickDelete && (
                <Button
                  variant="outlined"
                  onClick={() => onClickDelete(schemeId)}
                  startIcon={
                    // @ts-ignore - SVG components accept SVG props at runtime
                    <SHARED_SVGS.DeleteIcon width={18} height={18} />
                  }
                  sx={{
                    textTransform: 'none',
                    color: '#DD360C',
                    borderColor: '#DD360C',
                    fontFamily: "'Segoe-UI-VF-semiBold', sans-serif",
                    fontSize: '14px',
                    padding: '10px 24px',
                    borderRadius: '4px',
                    '&:hover': {
                      borderColor: '#DD360C',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  <GetString
                    text="Delete"
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#DD360C"
                  />
                </Button>
              )}
              {onClickEdit && (
                <Button
                  variant="contained"
                  onClick={() => onClickEdit(schemeId)}
                  startIcon={
                    // @ts-ignore - SVG components accept SVG props at runtime
                    <CustomSvg
                      svg={SHARED_SVGS.EditIconNew}
                      colors={{ fill: '#FFFFFF' }}
                      width={18}
                      height={18}
                    />
                  }
                  sx={{
                    textTransform: 'none',
                    backgroundColor: '#32A7E8',
                    fontFamily: "'Segoe-UI-VF-semiBold', sans-serif",
                    fontSize: '14px',
                    padding: '10px 24px',
                    borderRadius: '4px',
                    '&:hover': {
                      backgroundColor: '#2a8fc7',
                    },
                  }}
                >
                  <GetString
                    text="Edit"
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#FFFFFF"
                  />
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </Drawer>
  );
};

export default SchemeDetailsDrawer;
