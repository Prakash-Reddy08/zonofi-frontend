import _ from 'lodash';
import { useEffect, useState } from 'react';
import {
  getAppliedFilters,
  getFilters,
  InputItem,
  ListInputItem,
  ListInputItemOptions,
  SortDirection,
  StringInputItem,
  StringInputItemOptions,
} from '../../filter';
import { useAppSelector } from '../../root';
import { FetchProductsParams, ProductVariants } from '../model';
import { getSelectedPrincipalAccount } from '../../user-preference';
import { getUserData } from '../../auth';
import { getSelectedChipCategory } from '../slice';
import { useGetLoggedInUserType } from '../../helpers';
import { getWorkspaceId } from '../../workspace';

interface useGetProductsListProps {
  fetchProducts: (options: FetchProductsParams) => void;
  fetchProductsResponse: any;
  pageNo: number;
  resetPageNo: () => void;
  searchKey?: string;
  customerId?: string;
  cfaId?: string;
}
export const useGetProductsList = ({
  fetchProducts,
  fetchProductsResponse,
  pageNo,
  resetPageNo,
  searchKey = '',
  customerId,
  cfaId,
}: useGetProductsListProps) => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedSortField = appliedFilters?.sortField;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  // const isSalesRoleEnabled =
  //   useAppSelector(getUserData).inviteUserType === 'Sales';
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPrincipal = loggedInUserType !== 'distributor';
  const isSales = loggedInUserType === 'sales';
  const Categories = useAppSelector(getFilters)?.listInputItem?.['Categories'];

  const selectedCategory = useAppSelector(getSelectedChipCategory);

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: (string | number)[];
      cfaIds?: (string | number)[];
      statusFilter: string;
      collectionIds: (string | number)[];
      skuCode: string;
      categoryCodes: string[];
    },
    composition: string
  ) => {
    fetchProducts({
      workspaceId: isSalesOrPrincipal
        ? workspaceId
        : selectedPrincipal?.principalWorkspaceId || '',
      params: {
        pageNo: pageNo,
        pageSize: 20,
        customerId: selectedPrincipal?.inviteId || '',
        cfaId: cfaId,
      },
      body: {
        searchKey: searchKey,
        includeCategoryCodesList: true,
        includeCategoryTreeList: true,
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        sortDirection: selectedSortField.direction,
        sortBy: selectedSortField.field,

        ...(isSalesOrPrincipal
          ? { customerId: selectedPrincipal?.inviteId || customerId || '' }
          : {}),
        ...filter,
      },
      dispatchFilter:
        _.isEmpty(filter?.divisionIds) &&
        _.isEmpty(filter?.cfaIds) &&
        !Categories,
    });
  };

  const getSearchedProductsData = (searchKey: string) => {
    fetchProducts({
      workspaceId: isSalesOrPrincipal
        ? workspaceId
        : selectedPrincipal?.principalWorkspaceId || '',
      params: {
        pageNo: pageNo,
        pageSize: 20,
        customerId: selectedPrincipal?.inviteId || customerId || '',
        cfaId: cfaId,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        includeCategoryTreeList: true,
        sortBy: '',
        sortDirection: SortDirection.ASCENDING,
        skuCode: '',
        ...(isSalesOrPrincipal
          ? { customerId: selectedPrincipal?.inviteId || customerId || '' }
          : {}),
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
        categoryCodes:
          selectedCategory?.categoryCode === 'All'
            ? []
            : selectedCategory?.categoryCode
            ? [selectedCategory?.categoryCode]
            : [],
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
          categoryCodes:
            selectedCategory?.categoryCode === 'All'
              ? []
              : selectedCategory?.categoryCode
              ? [selectedCategory?.categoryCode]
              : [],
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
  }, [appliedFilters, selectedCategory]);

  useEffect(() => {
    getProducts();
  }, [pageNo, appliedFilters, selectedCategory]);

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

  return { productsData, totalProducts: fetchProductsResponse?.data?.total };
};
