import _ from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import {
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
  getSortField,
  StringInputItem,
  StringInputItemOptions,
} from '../../filter';
import { getActivePOOrderLines, POLineData } from '../../orders';
import { useAppSelector } from '../../root';
import { FetchProductsParams, Products, ProductVariants } from '../model';
import { useFocusEffect } from '@react-navigation/native';
import { getSelectedPrincipalAccount } from '../../user-preference';

interface useGetProductsListProps {
  fetchProducts: (options: FetchProductsParams) => void;
  fetchProductsResponse: any;
  pageNo: number;
  sortBy: string;
  sortDirection: string;
  resetPageNo: any;
}
export const useGetProductsList = ({
  fetchProducts,
  fetchProductsResponse,
  pageNo,
  sortBy,
  sortDirection,
  resetPageNo,
}: useGetProductsListProps) => {
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedSortField = useAppSelector(getSortField);
  const pagination = useAppSelector(getPaginationKey);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [compositionKey, setCompositionKey] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const [pageSize, setPageSize] = useState(pagination);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [activeResponse, setActiveResponse] = useState<Products>();

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: string[];
      cfaIds?: string[];
      statusFilter: string;
      collectionIds: string[];
    },
    composition: string
  ) => {
    fetchProducts({
      workspaceId: selectedPrincipal.principalWorkspaceId || '',
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        customerId: selectedPrincipal.inviteId || '',
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        skuCode: skuCode,
        sortDirection: selectedSortField.direction,
        sortBy: selectedSortField.field,
        ...filter,
      },
      dispatchFilter:
        _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
    });
  };

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let composition = '';
    if (appliedFilters) {
      composition = appliedFilters?.stringInputItem
        ? (appliedFilters?.stringInputItem as StringInputItem)[
            StringInputItemOptions.composition
          ]
        : '';
      setCompositionKey(composition);
      const skuCode = appliedFilters?.stringInputItem
        ? (appliedFilters?.stringInputItem as StringInputItem)[
            StringInputItemOptions.skuCode
          ]
        : '';
      setSkuCode(skuCode);
    }
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedSchemes: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCollections = selectedFilters.find((x) => x[0] === 'Category');
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      const findSchemes = selectedFilters.find((x) => x[0] === 'Scheme Type');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];
      const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      const selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];
      selectedInventories = !_.isUndefined(findInventories)
        ? findInventories[1]
        : [];
      selectedStocks = !_.isUndefined(findStocks) ? findStocks[1] : [];
      selectedSchemes = !_.isUndefined(findSchemes) ? findSchemes[1] : [];
      selectedFilters
        ?.filter(
          (x) =>
            x[0] !== 'Divisions' &&
            'Status ' &&
            'Category' &&
            'CFA Inventory' &&
            'Stock Level' &&
            'CFAs'
        )
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const collections = selectedCollections
        ?.filter((x: { selected: any }) => x.selected)
        ?.map((x: { id: any }) => x.id);
      const finalCollections = collections?.map((x: { toString: () => any }) =>
        x?.toString()
      );

      const filterResult = {
        statusFilter: selectedStatus
          ?.filter((x: { selected: any }) => x.selected)
          .map((x: { id: any }) => x.id)
          .toString(),
        inventoryFilter: selectedInventories
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        stockFilter: selectedStocks
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        divisionIds: selectedDivisions
          ?.filter((x) => x.selected)
          .map((x) => x.id),
        cfaIds: selectedCFAs?.filter((x) => x.selected).map((x) => x.id),
        schemeType: selectedSchemes
          ?.filter((x) => x.selected)
          .map((x) => {
            if (x.value === 'Free Product') {
              return 'buy_x_get_y_free';
            } else {
              return 'product_discount';
            }
          }),

        collectionIds: finalCollections,
      };
      getData(filterResult, composition);
    } else {
      getData(
        {
          inventoryFilter: '',
          stockFilter: '',
          divisionIds: [],
          cfaIds: [],
          statusFilter: '',
          collectionIds: [],
        },
        composition
      );
    }
  };

  const setResponse = (res: any) => {
    if (res?.data && res?.data?.products) {
      let temp: ProductVariants[] = [];
      res?.data?.products.map((item: any) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = _.isArray(res?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        const productInCart =
          orderLines.find(
            (x: POLineData) =>
              x?.productVariantId === (object?.id || object?.productVariantId)
          )?.quantity || 0;
        return { ...object, id: object.id, productInCart };
      });
      setProductsData(data);
      setActiveResponse(res?.data);
    }
  };

  useEffect(() => {
    if (pageNo === 1) {
      getProducts();
    } else {
      resetPageNo();
    }
  }, [
    appliedFilters,
    appliedFilters.listInputItem,
    appliedFilters.stringInputItem,
    appliedFilters.searchInputItem,
  ]);

  useFocusEffect(
    useCallback(() => {
      getProducts();
    }, [pageNo, sortBy, sortDirection, skuCode])
  );

  useEffect(() => {
    if (
      searchKey !== '' &&
      !_.isUndefined(searchKey) &&
      searchKey?.length >= 3
    ) {
      getProducts();
    }
  }, [searchKey]);

  useEffect(() => {
    setResponse(fetchProductsResponse);
  }, [fetchProductsResponse]);

  return { productsData };
};
