import _ from 'lodash';
import { useEffect, useState } from 'react';
import {
  getAppliedFilters,
  getSortField,
  InputItem,
  ListInputItem,
  ListInputItemOptions,
  StringInputItem,
  StringInputItemOptions,
} from '../../filter';
import { useAppSelector } from '../../root';
import { FetchProductsParams, ProductVariants } from '../model';
import { getSelectedPrincipalAccount } from '../../user-preference';
import { SortDirection } from '@zonofi/zono-app';

interface useGetProductsListProps {
  fetchProducts: (options: FetchProductsParams) => void;
  fetchProductsResponse: any;
  pageNo: number;
  sortBy?: string;
  sortDirection?: string;
  resetPageNo: () => void;
  searchKey?: string;
}
export const useGetProductsList = ({
  fetchProducts,
  fetchProductsResponse,
  pageNo,
  sortBy,
  sortDirection,
  resetPageNo,
  searchKey = '',
}: useGetProductsListProps) => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedSortField = useAppSelector(getSortField);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: (string | number)[];
      cfaIds?: (string | number)[];
      statusFilter: string;
      collectionIds: (string | number)[];
      skuCode: string;
    },
    composition: string
  ) => {
    fetchProducts({
      workspaceId: selectedPrincipal.principalWorkspaceId || '',
      params: {
        pageNo: pageNo,
        pageSize: 20,
        customerId: selectedPrincipal.inviteId || '',
      },
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        sortDirection: sortDirection
          ? sortDirection
          : selectedSortField.direction,
        sortBy: sortBy ? sortBy : selectedSortField.field,
        ...filter,
      },
      dispatchFilter:
        _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
    });
  };

  const getSearchedProductsData = (searchKey: string) => {
    fetchProducts({
      workspaceId: selectedPrincipal.principalWorkspaceId || '',
      params: {
        pageNo: pageNo,
        pageSize: 20,
        customerId: selectedPrincipal.inviteId || '',
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        sortBy: '',
        sortDirection: SortDirection.ASCENDING,
        skuCode: '',
      },
      dispatchFilter: false,
    });
  };

  const getSelectedIds = (filter: InputItem[]) =>
    filter?.filter((item) => item.selected).map((item) => item.id) || [];

  const getSelectedSchemeTypes = (filter: InputItem[]) =>
    filter
      ?.filter((item) => item.selected)
      .map((item) =>
        item.value === 'Free Product' ? 'buy_x_get_y_free' : 'product_discount'
      ) || [];

  const getProducts = () => {
    const stringFilters = appliedFilters?.stringInputItem as StringInputItem;
    const composition =
      (stringFilters || {})[StringInputItemOptions.composition] || '';
    const skuCode = (stringFilters || {})[StringInputItemOptions.skuCode] || '';
    const listInputItems = appliedFilters?.listInputItem as ListInputItem;

    if (listInputItems) {
      const filterResult = {
        statusFilter: getSelectedIds(
          listInputItems[ListInputItemOptions.status]
        ).toString(),
        inventoryFilter: getSelectedIds(
          listInputItems[ListInputItemOptions.cfaInventory]
        ).toString(),
        stockFilter: getSelectedIds(
          listInputItems[ListInputItemOptions.stockLevel]
        ).toString(),
        divisionIds: getSelectedIds(
          listInputItems[ListInputItemOptions.divisions]
        ),
        cfaIds: getSelectedIds(listInputItems[ListInputItemOptions.cfa]),
        schemeType: getSelectedSchemeTypes(
          listInputItems[ListInputItemOptions.schemeType]
        ),
        skuCode: skuCode,
        collectionIds: getSelectedIds(
          listInputItems[ListInputItemOptions.collections]
        ).map(String),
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
          skuCode: '',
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
        return { ...object, id: object.id };
      });
      setProductsData(data);
    }
  };

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters]);

  useEffect(() => {
    getProducts();
  }, [pageNo, appliedFilters]);

  useEffect(() => {
    if (
      searchKey !== '' &&
      !_.isUndefined(searchKey) &&
      searchKey?.length >= 3
    ) {
      getSearchedProductsData(searchKey);
    }
  }, [searchKey]);

  useEffect(() => {
    setResponse(fetchProductsResponse);
  }, [fetchProductsResponse]);

  return { productsData };
};
