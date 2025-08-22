import { SVGS } from '@zonofi/commerce-design-system';
import React from 'react';
import {
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListQuery,
  getWorkspaceId,
  Location,
  ColumnConfig,
  CreateSchemeInitialState,
  CustomerSchemeSummary,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { CustomSvg, TexWithTruncate } from '@zonofi/shared';
import { useEffect, useMemo, useState } from 'react';
import { cfaColumnConfig } from '../../configs/cfas';
import { customerColumnConfig } from '../../configs/customers';
import { Chips, ChipsListItem } from '../components/chips';
import { ZoAvatar, AvatarSizeVariants } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface CreateSchemePublishProps {
  createSchemeData: CreateSchemeInitialState;
}

export const useCreateSchemePublish = (props: CreateSchemePublishProps) => {
  const { createSchemeData } = props;
  const [searchVal, setSearchVal] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<string>();
  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const onOpenCustomerDropdown = () => {
    setIsInputFocused(true);
    onSearchCustomers('');
  };

  const onSearchCustomers = (val: string) => {
    setSearchVal(val);
    fetchCustomers({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      ...(val && val?.length > 0 ? { searchKey: val } : {}),
    });
  };

  const onSearchCfas = (val: string) => {
    setSearchVal(val);
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      includeDivisionData: true,
      ...(val && val?.length > 0 ? { searchKey: val } : {}),
    });
  };

  const hideDropdown = useMemo(() => {
    if (isInputFocused) return false;
    return searchVal?.length === 0;
  }, [searchVal, isInputFocused]);

  const onOpenCfasDropdown = () => {
    setIsInputFocused(true);
    onSearchCfas('');
  };

  const getCustomerData = (
    cfas: CustomerSchemeSummary[],
    onRemove: (val: CustomerSchemeSummary) => any,
  ) => {
    console.log(cfas, 'return the cafs');
    return cfas?.map((item) => {
      const routeChips: ChipsListItem[] =
        item?.routes && item?.routes.length > 0
          ? item.routes.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.channelName,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      const segmentsChips: ChipsListItem[] =
        item?.customer_segment && item?.customer_segment.length > 0
          ? item.customer_segment.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.channelName,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      return {
        customer: item?.companyName ? (
          <div
            className="schemeDetailsSec"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <ZoAvatar
              title={
                typeof item.companyName === 'string'
                  ? item.companyName
                  : 'Default Title'
              }
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <TexWithTruncate title={item?.companyName} truncateValue={18} />
              {/* <span>{item?.name}</span> */}
              <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                {item?.phone}
              </span>
            </div>
          </div>
        ) : (
          '-'
        ),
        routes: <Chips tags={routeChips} />,
        segments: <Chips tags={segmentsChips} />,
        code: item?.distributorCode || '-',
        mobile: item?.phone,
        action: (
          <div onClick={() => onRemove(item)} style={{ cursor: 'pointer' }}>
            <CustomSvg svg={SVGS.DeleteIcon} colors={{ fill: 'red' }} />
          </div>
        ),
      };
    });
  };

  const getCfaData = (cfas: Location[], onRemote: (val: Location) => any) => {
    return cfas?.map((item) => {
      return {
        cfa: [item?.supplierName, item?.fulfillmentLocationCode],
        status: {
          isActive: item?.isActive,
        },
        mobile: item.phone ?? '-',
        city: [item?.cityName ?? '-', item?.state ?? '-'],
        pincode: item?.postalCode ?? '-',
        action: (
          <div onClick={() => onRemote(item)} style={{ cursor: 'pointer' }}>
            <CustomSvg svg={SVGS.DeleteIcon} colors={{ fill: 'red' }} />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (createSchemeData?.cfas?.length !== 0) {
      setSelectedConfig('cfa');
    }
    if (createSchemeData?.customers?.length !== 0) {
      setSelectedConfig('customer');
    }
    if (createSchemeData?.stateCodes?.length !== 0) {
      setSelectedConfig('region');
    }
  }, [createSchemeData]);

  const columnConfig: Record<any, ColumnConfig> = useMemo(() => {
    if (createSchemeData.applySchemeFor === 'customers') {
      return customerColumnConfig;
    } else if (createSchemeData.applySchemeFor === 'cfas') {
      return cfaColumnConfig;
    } else {
      return cfaColumnConfig;
    }
  }, [createSchemeData.applySchemeFor]);

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (selectedConfig === 'cfa') {
      onSearchCfas('');
    } else if (selectedConfig === 'customers') {
      onSearchCustomers('');
    } else if (selectedConfig === 'region') {
    }
  }, [selectedConfig, isInputFocused]);

  return {
    fetchCfasResponse,
    fetchCustomersResponse,
    onOpenCustomerDropdown,
    onOpenCfasDropdown,
    searchVal,
    setSearchVal,
    onSearchCustomers,
    onSearchCfas,
    isInputFocused,
    hideDropdown,
    setIsInputFocused,
    getCustomerData,
    getCfaData,
    columns,
  };
};
