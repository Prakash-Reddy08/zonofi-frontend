import {
  CfaUpdateRequest,
  CfaCustomerData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetCfaAndDivisionCustomersQuery,
  useLazyGetLocationDetailsByIdQuery,
  CFAPriceList,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEffect, useState } from 'react';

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

export const useCfaDetailsDrawer = ({
  onClose,
  locationId,
}: {
  onClose: () => void;
  locationId: string;
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [fetchCFADetailsAPI, fetchCFADetailsAPIResponse] =
    useLazyGetLocationDetailsByIdQuery();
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
    if (!_.isEmpty(locationId) && selectedTab === 0) {
      fetchCFADetailsAPI({ cfaId: locationId, workspaceId: workspaceId });
    }
  }, []);

  useEffect(() => {
    if (!_.isEmpty(locationId) && selectedTab === 1) {
      fetchCfaAndDivisionCustomers({
        workspaceId: workspaceId,
        fullFillmentLocationId: locationId,
      });
    }
  }, [locationId, selectedTab]);

  useEffect(() => {
    if (
      fetchCFADetailsAPIResponse?.isSuccess &&
      fetchCFADetailsAPIResponse?.data
    ) {
      setDetails({
        fulfillmentLocationId: fetchCFADetailsAPIResponse?.data?.cfa?.id,
        fulfillmentLocationCode:
          fetchCFADetailsAPIResponse?.data?.cfa?.fulfillmentLocationCode,
        fulfillmentAddress:
          fetchCFADetailsAPIResponse?.data?.cfa?.fulfillmentAddress,
        GSTNumber: fetchCFADetailsAPIResponse?.data?.cfa?.GSTNumber,
        postalCode: fetchCFADetailsAPIResponse?.data?.cfa?.postalCode,
        businessPan: fetchCFADetailsAPIResponse?.data?.cfa?.businessPan,
        stateId: fetchCFADetailsAPIResponse?.data?.cfa?.stateId,
        supplierName: fetchCFADetailsAPIResponse?.data?.cfa?.supplierName,
        country: fetchCFADetailsAPIResponse?.data?.cfa?.country,
        workspaceId: fetchCFADetailsAPIResponse?.data?.cfa?.workspaceId,
        city: {
          id: fetchCFADetailsAPIResponse?.data?.cfa?.city?.id ?? '',
          cityCode: fetchCFADetailsAPIResponse?.data?.cfa?.city?.cityCode ?? '',
          name: fetchCFADetailsAPIResponse?.data?.cfa?.cityName ?? '',
          isoCode: fetchCFADetailsAPIResponse?.data?.cfa?.city?.isoCode ?? '',
        },
        state: {
          id: fetchCFADetailsAPIResponse?.data?.cfa?.state?.id ?? '',
          name: fetchCFADetailsAPIResponse?.data?.cfa?.state?.name ?? '',
          stateCode:
            fetchCFADetailsAPIResponse?.data?.cfa?.state?.stateCode ?? '',
          isoCode: fetchCFADetailsAPIResponse?.data?.cfa?.state?.isoCode ?? '',
          gstStatecode:
            fetchCFADetailsAPIResponse?.data?.cfa?.state?.gstStatecode ?? '',
        },
        numberOfCustomers:
          fetchCFADetailsAPIResponse?.data?.cfa?.numberOfCustomers ?? 0,
        numberOfDivisions:
          fetchCFADetailsAPIResponse?.data?.cfa?.numberOfDivisions ?? 0,
        physicalAddress: fetchCFADetailsAPIResponse?.data?.cfa
          ?.physicalAddress ?? {
          address1: '',
        },
        email: fetchCFADetailsAPIResponse?.data?.cfa?.email ?? '-',
        phone: fetchCFADetailsAPIResponse?.data?.cfa?.phone ?? '-',
        priceListCode:
          fetchCFADetailsAPIResponse?.data?.cfa?.priceLists?.find(
            (x) => x?.isActive
          )?.code ?? '',
        priceLists: fetchCFADetailsAPIResponse?.data?.cfa?.priceLists ?? [],
      });
    }
  }, [fetchCFADetailsAPIResponse]);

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

  return {
    details,
    customerData,
    cfaAndDivisionCustomers,
    closeDrawer,
    setSelectedTab,
    isLoading:
      fetchCFADetailsAPIResponse?.isLoading ||
      fetchCFADetailsAPIResponse?.isFetching,
  };
};
