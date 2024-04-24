import React, { useEffect, useMemo, useState } from 'react';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import { View } from 'react-native';
import CartCard from '../cart-card/cart-card';
import {
  CartPOFileDisplayData,
  ConfigModule,
  OrderSplitBy,
  POLineData,
  PoFile,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  useGetCustomerDivisionCreditLimitMutation,
  useGetCustomerLedgerMutation,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import moment from 'moment';
export interface ProductVariant {
  sku: string;
  translations: Translation[];
}

export interface Translation {
  name: string;
}

export interface TaxLine {
  taxRate: number;
  taxAmount: string;
  taxCategory: string;
  taxCode: string;
}

export interface InvoiceLineSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceLines: any[];
}

export interface ProductVariant {
  sku: string;
  translations: Translation[];
}

export interface Translation {
  name: string;
}

export interface GroupedDataAccordionProps {
  data: POLineData[];
  poFileId: string;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string,
    poFile: PoFile
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
  expandedId?: number[];
  id?: number;
  poFile: PoFile;
  isLoadingDetails: boolean;
}

export interface SplittedData {
  divisionGroup: POLineData[];
  cfaGroup: POLineData[];
  discardedGroup: POLineData[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
  poFileId,
  getGroupedLineData,
  id,
  expandedId,
  poFile,
  isLoadingDetails,
}) => {
  const [groupedData, setGroupedData] = useState<
    {
      id: string;
      name: string;
      split: string;
      creditLimit?: number;
      subRows: CartPOFileDisplayData[];
    }[]
  >([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const [getCustomerDivisionCreditLimit, customerDivisionCreditLimitRes] =
    useGetCustomerDivisionCreditLimitMutation();
  const [divisionIds, setDivisionIds] = useState<string[]>([]);

  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);

  useEffect(() => {
    getConfigDetails({
      workspaceId: principalWorkspaceDetails.sellerId,
      module: ConfigModule.ORDER,
      rollback: false,
    });
  }, []);

  useEffect(() => {
    if (
      configDetailsRes?.data?.config?.orderSplitBy === OrderSplitBy.cfaDivision
    ) {
      const divisionIds__ = data
        ?.map((x) => x?.divisionId)
        ?.filter((x) => !_.isUndefined(x));
      const divisionIds_ = divisionIds__?.filter(
        (value, index) => divisionIds__.indexOf(value) === index
      );
      if (!_.isEmpty(divisionIds_)) {
        getCustomerDivisionCreditLimit({
          sellerWorkspaceId: workspaceId,
          inviteId:
            selectedCustomerDetails.id || principalWorkspaceDetails?.inviteId,
          divisionIds: divisionIds_,
        });
      }
    }
  }, [configDetailsRes, data]);

  const getSplittedData = (data: POLineData[]) => {
    const divisionGroup: POLineData[] = [];
    const cfaGroup: POLineData[] = [];
    const discardedGroup: POLineData[] = [];
    data.forEach((x) => {
      const isCFAValid =
        (!_.isNil(x.CFAId) && !_.isEmpty(x.CFAId)) ||
        (!_.isNil(x.CFA) && !_.isEmpty(x.CFA));

      const isDivisionValid =
        (!_.isNil(x.divisionId) && !_.isEmpty(x.divisionId)) ||
        (_.isNil(x.divisionName) && !_.isEmpty(x.divisionName));

      if (
        configDetailsRes?.data?.config?.orderSplitBy === OrderSplitBy.cfa ||
        configDetailsRes?.data?.config?.orderSplitBy ===
          OrderSplitBy.cfaHeaderDivision
      ) {
        cfaGroup.push(x);
      } else if (
        configDetailsRes?.data?.config?.orderSplitBy ===
        OrderSplitBy.cfaDivision
      ) {
        divisionGroup.push(x);
      } else {
        discardedGroup.push(x);
      }
    });
    setDivisionIds(divisionGroup?.map((x) => x?.divisionId));
    return {
      divisionGroup,
      cfaGroup,
      discardedGroup,
    };
  };
  const setAllGroupedData = () => {
    let splittedData: SplittedData = {
      divisionGroup: [],
      cfaGroup: [],
      discardedGroup: [],
    };
    splittedData = getSplittedData(data ?? []);

    const divisionGroupedData = getGroupedLineData(
      splittedData.divisionGroup,
      'DIV',
      'mini',
      poFileId,
      poFile
    ).map((x) => {
      const creditLimit =
        customerDivisionCreditLimitRes?.data?.creditLimitData.find(
          (y) => y?.divisionId === x?.id
        )?.creditLimit ?? undefined;

      return { ...x, split: 'DIV', creditLimit };
    });

    const cfaGroupedData = getGroupedLineData(
      splittedData.cfaGroup,
      'CFA',
      'mini',
      poFileId,
      poFile
    ).map((x) => {
      return { ...x, split: 'CFA' };
    });

    const discardedGroupData = getGroupedLineData(
      splittedData.discardedGroup,
      'TBD',
      'mini',
      poFileId,
      poFile
    ).map((x) => {
      return { ...x, split: 'TBD' };
    });

    setGroupedData([
      ...divisionGroupedData,
      ...cfaGroupedData,
      ...discardedGroupData,
    ]);
  };

  useEffect(() => {
    setAllGroupedData();
  }, [data, id, expandedId, configDetailsRes, customerDivisionCreditLimitRes]);

  useEffect(() => {}, []);

  useEffect(() => {
    setExpandedIds(groupedData.map((_x, i) => i));
  }, [groupedData.length]);

  const displayData: AccordionItem[] = useMemo(() => {
    return groupedData.map((item, index) => {
      return {
        title: (
          <CartGroupHeader
            title={item.name}
            skuCount={item.subRows.length}
            expanded={expandedIds.includes(index)}
            segment={item.split}
            poFileId={poFileId}
            creditLimit={item?.creditLimit}
            data={item.subRows}
            poFileImportSource={poFile.importSource}
          />
        ),
        content: (
          <View
            style={{
              paddingVertical: 8,
              borderColor: colors.grey.color,
              borderTopRightRadius: 4,
              borderBottomLeftRadius: 4,
              borderBottomRightRadius: 4,
              borderWidth: 1,
            }}
          >
            {item.subRows.map((item, index) => (
              <CartCard index={index} data={item} />
            ))}
          </View>
        ),
      };
    });
  }, [groupedData]);

  return poFile?.importSource !== 'manual' && isLoadingDetails ? (
    <ActivityIndicator size={'large'} color={colors.lightGrey.color} />
  ) : (
    <CustomAccordianList
      activeItem={expandedIds}
      setActiveItem={setExpandedIds}
      data={displayData}
      multi={true}
      borderless={true}
      verticalSpacing={6}
    />
  );
};

export default GroupedDataAccordion;
