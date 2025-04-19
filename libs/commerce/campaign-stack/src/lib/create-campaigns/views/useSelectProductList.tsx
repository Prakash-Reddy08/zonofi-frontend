import {
  dispatch,
  getAppliedFilters,
  getPaginationKey,
  getSearchActiveScreen,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspace,
  ListInputItemOptions,
  SortDirection,
  StringInputItemOptions,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useCreateCampaignMutation,
  useGetCampaignProductsMutation,
  useGetProductsListMutation,
  useRemoveProductFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { CampaignDataProps } from '../CreateCampaigns';
import { useState, useEffect, useCallback } from 'react';
import { parsedProductList } from '../configs/parsedProducts';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useSearchParams } from 'react-router-dom';
import { productList } from '../configs/products';
import { SHARED_SVGS } from '@zonofi/shared';
import { debounce } from 'lodash';
import _ from 'lodash';

interface useSelectProductListProps {
  setOpenProductsDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer?: boolean;
  openProductUploadDrawer?: boolean;
  setOpenProductUploadDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  campaignData?: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const useSelectProductList = (props: useSelectProductListProps) => {
  const {
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
    setOpenProductUploadDrawer,
    campaignData,
    onChange,
  } = props;
  const pagination = useAppSelector(getPaginationKey);
  const searchText = useAppSelector(getSearchKey);
  const [compositionKey, setCompositionKey] = useState('');
  const workspace = useAppSelector(getWorkspace);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [searchAddPageSize, setSearchAddPageSize] = useState(pagination);
  const [searchAddPageNo, setSearchAddPageNo] = useState(1);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const [params] = useSearchParams();
  const campaignId = params?.get('id') || '';
  const [skuCode, setSkuCode] = useState('');
  const [campaignProduct, campaignProductResponse] =
    useGetCampaignProductsMutation();

  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveProductFromCampaignMutation();

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const getCampaignProduct = () => {
    campaignProduct({
      campaignId: campaignData?.selectedCampaignId || campaignId,
      workspaceId: workspace.id,
      ...(!_.isEmpty(searchKey) ? { searchKey } : {}),
      pageNo: pageNo,
      pageSize: pageSize,
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      getCampaignProduct();
      if (campaignId) {
        // addCustomerSuccess();
      }
    }
  }, [createCampaignResponse]);
  // useEffect(() => {
  //   if (removeCustomerFromCampaignResponse?.isSuccess) {
  //     getCampaignProduct();
  //   }
  // }, [removeCustomerFromCampaignResponse]);

  useEffect(() => {
    getCampaignProduct();
  }, [
    campaignData?.selectedCampaignId,
    openProductUploadDrawer,
    pageSize,
    pageNo,
  ]);

  const onAddProductCampaign = async (
    draftProductIds: string[],
    campaignId: string
  ) => {
    const formData = new FormData();
    //@ts-ignore
    formData.append('sendNow', false);

    const newProductsIds = draftProductIds?.filter(
      (id) => !campaignData?.productsIds?.includes(id)
    );
    if (newProductsIds && !_.isEmpty(newProductsIds)) {
      newProductsIds.forEach((id) => {
        !_.isUndefined(id) && formData.append('productVariants[]', id);
      });
    }

    formData.append('id', campaignId);

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };
  const removeProduct = async (productVariantIds: number[]) => {
    await removeProductFromCampaign({
      campaignId,
      sellerWorkspaceId: workspace.id,
      productVariantIds,
    });
  };

  useEffect(() => {
    if (removeProductFromCampaignResponse?.isSuccess) {
      getCampaignProduct();
    }
  }, [removeProductFromCampaignResponse]);

  const searchAddProduct = () => {
    if (
      (campaignData?.selectedCampaignId &&
        !_.isEmpty(campaignData?.selectedCampaignId)) ||
      campaignId
    ) {
      onAddProductCampaign(
        draftProductIds ?? [],
        campaignData?.selectedCampaignId || campaignId
      );
      onChange('draftProductIds', []);

      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    }
  };

  const getStatus = (status: number | undefined) => {
    switch (status) {
      case 0:
        return {
          text: 'Locked',
          bgColor: '#fdf3ec',
          fontColor: '#F08943',
        };
      default:
        return {
          text: 'Unlocked',
          bgColor: '#4F9E521A',
          fontColor: '#4F9E52',
        };
    }
  };

  const {
    productsIds,
    draftProductIds,
    assignedProductIds,
    assignedParsedProductIds,
  } = campaignData;

  const handleKeyEnter = () => {};
  const [productsList, productsListResponse] = useGetProductsListMutation();

  const parsedColumns = useReactTableCell(
    parsedProductList,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const checkboxData = {
    checkboxIcon: (() => {
      if (!draftProductIds?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      const currentPageIds =
        productsListResponse.data?.products?.flatMap((item) =>
          item.productVariants
            .filter(
              (variant) =>
                !productsIds?.includes(variant?.id?.toString()) &&
                variant?.enabled
            )
            ?.map((x) => x.id.toString())
        ) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        draftProductIds.includes(id.toString())
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        productsListResponse.data?.products?.flatMap((item) =>
          item?.productVariants
            ?.filter(
              (variant) =>
                !productsIds?.includes(variant?.id?.toString()) &&
                variant?.enabled
            )
            ?.map((x) => x?.id.toString())
        ) || [];

      if (
        currentPageIds?.every((id) => draftProductIds?.includes(id.toString()))
      ) {
        // Deselect only the customers from current page
        // const currentPageIds = productsListResponse?.data?.products
        //   ?.filter(
        //     (x) => !productsIds?.includes(x?.id?.toString())
        //     // && !(x?.isActive === 0)
        //   )
        //   ?.map((item) => item.id);
        const newSelectedIds = draftProductIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        onChange('draftProductIds', newSelectedIds);
      } else {
        // Add current page customers to existing selection
        // const currentPageIds =
        //   productsListResponse?.data?.products
        //     ?.filter(
        //       (x) => !productsIds?.includes(x?.id?.toString())
        //       // && !(x?.isActive === 0)
        //     )
        //     ?.map((item) => item.id) ?? [];
        const newSelectedIds = [...(draftProductIds ?? []), ...currentPageIds];

        onChange('draftProductIds', newSelectedIds);
      }
    },
  };
  const columns = useReactTableCell(
    productList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  useEffect(() => {
    getProduct();
  }, [
    skuCode,
    pageNo,
    searchAddPageNo,
    searchAddPageSize,
    openProductsDrawer,
    openProductsDrawer
      ? Object.keys(appliedFilters)?.length && appliedFilters
      : null,
  ]);

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: string[];
      categoryCodes: string[];
      cfaIds?: string[];
      statusFilter: string;
      collectionIds: string[];
    },
    composition: string
  ) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' &&
      filter?.stockFilter === '' &&
      composition === '';
    if (checkNewFilters) {
      productsList({
        workspaceId: workspace.id,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          searchKey: searchKey,
          includeFacets: true,
          includeDivisions: true,
          includeCategoryCodesList: true,
          includeCfas: true,
          skuCode: skuCode,
          sortDirection: SortDirection.ASCENDING,
          ...filter,
        },
        dispatchFilter:
          _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
      });
    }
  };

  const getProduct = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let composition = '';
    if (appliedFilters) {
      composition = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.composition] ||
          ''
        : '';
      setCompositionKey(composition);
      const skuCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        : '';
      setSkuCode(skuCode);
    }
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedStatus: any = [];
      let selectedCollections: any = [];
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedSchemes: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCollections = selectedFilters.find(
        (x) => x[0] === 'Collections'
      );
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      const findSchemes = selectedFilters.find((x) => x[0] === 'Scheme Type');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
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
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());

      const filterResult = {
        statusFilter: selectedStatus
          ?.filter((x) => x.selected)
          .map((x) => x.id)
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
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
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
          categoryCodes: [],
          statusFilter: '',
          collectionIds: [],
        },
        composition
      );
    }
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      if (activeSearchScreen === 'addCampaignProducts') {
        productsList({
          workspaceId: workspace.id,
          params: {},
          body: {
            searchKey: searchKey,
          },
        });
      }
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      getProduct();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    if (campaignProductResponse?.data && campaignProductResponse?.isSuccess) {
      const productData = campaignProductResponse?.data?.data?.products;
      setOpenProductsDrawer && setOpenProductsDrawer(false);
      onChange(
        'productsIds',
        productData?.map((x) => x.productVariants?.[0]?.id.toString())
      );
      onChange('totalCustomers', campaignProductResponse?.data?.data?.total);
    }
  }, [campaignProductResponse]);

  const productData = [
    ...(campaignProductResponse?.data?.data?.products ?? []),
  ];

  return {
    campaignProductResponse,
    setPageNo,
    pageNo,
    pageSize,
    setPageSize,
    handleKeyEnter,
    productData,
    parsedColumns,
    columns,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    productsListResponse,
    getStatus,
    searchAddProduct,
    removeProduct,
    isMappingLoading:
      createCampaignResponse?.isLoading || campaignProductResponse?.isLoading,
  };
};
