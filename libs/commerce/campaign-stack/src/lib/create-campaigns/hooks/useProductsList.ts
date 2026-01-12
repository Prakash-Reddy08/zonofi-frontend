import { useReactTableCell } from '@zonofi/seller-utilities';
import { productList } from '../configs/products';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  getActionToastData,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getSearchActiveScreen,
  getSelectedFilterIds,
  ListInputItemOptions,
  SortDirection,
  StringInputItemOptions,
  updateSearchActive,
  updateSearchKey,
  useCreateCampaignMutation,
  useGetCampaignProductsMutation,
  useRemoveAllProductFromCampaignMutation,
  CampaignDataProps,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useGetProductsListMutation,
  updateActionToastData,
  MultiToastType,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { useLocation, useSearchParams } from 'react-router-dom';
import { parsedProductsList } from '../configs/parsedProducts';
import { SVGS } from '@zonofi/commerce-design-system';

interface ProductListHookProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  assignedProductIds?: string[];
  showActive?: boolean;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  openProductUploadDrawer: boolean;
  addProductSuccess: () => void;
  draftCampaignId?: string;
  closeDetailsDrawer?: () => void;
}

export const useProductsList = (props: ProductListHookProps) => {
  const {
    campaignData,
    onChange,
    assignedProductIds,
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
    addProductSuccess,
    draftCampaignId,
    closeDetailsDrawer,
  } = props;
  const [skuCode, setSkuCode] = useState('');
  const actionToastData = useAppSelector(getActionToastData);
  const [compositionKey, setCompositionKey] = useState('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { assignedParsedProductIds } = campaignData;
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [searchAddPageSize, setSearchAddPageSize] = useState(pagination);
  const [searchAddPageNo, setSearchAddPageNo] = useState(1);
  const [selectedAllProducts, setSelelectAllProducts] =
    useState<boolean>(false);
  const [parsedSelectedProducts, setParsedSelectedProducts] =
    useState<boolean>(false);

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveAllProductFromCampaignMutation();

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const workspace = useAppSelector(getWorkspace);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>();

  const [params] = useSearchParams();
  const journeyId = params?.get('journeyId');

  const location = useLocation();
  const campaignId = draftCampaignId
    ? draftCampaignId
    : location?.pathname?.split('/')?.at(-1) || '';

  const productsData = [
    ...(campaignProductsResponse?.data?.data?.products ?? []),
  ];

  const getCampaignProduct = (searchKey?: string) => {
    const categoryCodes = getSelectedIds(ListInputItemOptions.categories) ?? [];
    const divisionIds = getSelectedIds(ListInputItemOptions.divisions) ?? [];
    if (campaignData?.selectedCampaignId || campaignId) {
      fetchCampaignProduct({
        campaignId: campaignData?.selectedCampaignId || campaignId,
        ...(searchKey ? { searchKey } : {}),
        workspaceId: workspace.id,
        ...(searchKey ? { pageNo: 1 } : { pageNo: pageNo }),
        pageSize,
        ...(categoryCodes?.length > 0 ? { categoryCodes } : {}),
        ...(divisionIds?.length > 0 ? { divisionIds } : {}),
        sellerWorkspaceId: workspace.id,
      });
    }
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      getCampaignProduct();
      setOpenProductsDrawer(false);
      closeDetailsDrawer && closeDetailsDrawer();
      if (campaignId) {
        addProductSuccess();
      }
    } else if (createCampaignResponse.isError) {
      setOpenProductsDrawer(false);
      closeDetailsDrawer && closeDetailsDrawer();
      dispatch(
        updateActionToastData({
          visibility: true,
          //@ts-ignore
          title: createCampaignResponse?.error?.data?.message ?? '',
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createCampaignResponse]);

  const checkboxData = {
    checkboxIcon: (() => {
      if (selectedAllProducts) return SVGS.Checked;
      if (!campaignData.draftProductIds?.length) {
        return SVGS.DefaultCheck;
      }

      const currentPageIds =
        productsResponse.data?.products?.flatMap((item) =>
          item.productVariants
            .filter(
              (variant) =>
                !assignedProductIds?.includes(variant?.id?.toString()) &&
                variant?.enabled
            )
            ?.map((x) => x.id)
        ) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        campaignData.draftProductIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SVGS.DefaultCheck;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SVGS.Checked;
      }
      return SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        productsResponse.data?.products?.flatMap((item) =>
          item?.productVariants
            ?.filter(
              (variant) =>
                !assignedProductIds?.includes(variant?.id?.toString()) &&
                variant?.enabled
            )
            ?.map((x) => x?.id)
        ) || [];

      if (
        currentPageIds.every((id) => campaignData.draftProductIds?.includes(id))
      ) {
        // Deselect only the products from current page
        const newSelectedIds = campaignData.draftProductIds?.filter(
          (id) => !currentPageIds.includes(id)
        );
        onChange('draftProductIds', newSelectedIds);
        setSelelectAllProducts(false);
      } else {
        // Add current page products to existing selection
        const newSelectedIds = [
          ...(campaignData.draftProductIds ?? []),
          ...currentPageIds,
        ];

        onChange('draftProductIds', newSelectedIds);
      }
    },
    options: [
      {
        text: 'Select this page',
        onClick: () => {
          const currentPageIds =
            productsResponse.data?.products?.flatMap((item) =>
              item?.productVariants
                ?.filter(
                  (variant) =>
                    !assignedProductIds?.includes(variant?.id?.toString()) &&
                    variant?.enabled
                )
                ?.map((x) => x?.id)
            ) || [];
          if (selectedAllProducts) {
            onChange('draftProductIds', currentPageIds);
          } else {
            const newSelectedIds = [
              ...(campaignData.draftProductIds ?? []),
              ...currentPageIds.filter(
                (id) => !(campaignData?.draftProductIds ?? []).includes(id)
              ),
            ];

            onChange('draftProductIds', newSelectedIds);
          }

          setSelelectAllProducts(false);
        },
      },
      {
        text: 'Select all products',
        onClick: () => {
          setSelelectAllProducts(true);
        },
      },
    ],
  };

  const updateIntoSelectedPage = (id: string) => {
    if (parsedSelectedProducts) {
      const currentPageIds =
        productsData?.filter(
          (item) =>
            item?.productVariants?.[0]?.id?.toString() !== id?.toString()
        ) || [];

      onChange('assignedParsedProductIds', currentPageIds);
      setParsedSelectedProducts(false);
    } else {
      const currentPageIds =
        productsResponse.data?.products?.flatMap((item) =>
          item?.productVariants
            ?.filter(
              (variant) =>
                !assignedProductIds?.includes(variant?.id?.toString()) &&
                variant?.enabled &&
                variant?.id?.toString() !== id?.toString()
            )
            ?.map((x) => x?.id)
        ) || [];
      onChange('draftProductIds', currentPageIds);
      setSelelectAllProducts(false);
    }
  };

  const onClearSelection = (status: boolean) => {
    if (openProductsDrawer) {
      setSelelectAllProducts(!status);
      onChange('draftProductIds', []);
    } else {
      setParsedSelectedProducts(!status);
      onChange('assignedParsedProductIds', []);
    }

    // setParsedSelectedCustomers(!status);
  };

  const parsedCheckboxData = {
    checkboxIcon: (() => {
      if (parsedSelectedProducts) return SVGS.Checked;
      if (!assignedParsedProductIds?.length) {
        return SVGS.DefaultCheck;
      }

      const currentPageIds =
        productsData?.map((item) => item?.productVariants?.[0]?.id) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        assignedParsedProductIds.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SVGS.DefaultCheck;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SVGS.Checked;
      }
      return SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        productsData?.map((item) => item?.productVariants?.[0]?.id) || [];

      if (
        currentPageIds?.every((id) => assignedParsedProductIds?.includes(id))
      ) {
        // Deselect only the products from current page
        const currentPageIds = productsData.map(
          (item) => item?.productVariants?.[0]?.id
        );
        const newSelectedIds = assignedParsedProductIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        onChange('assignedParsedProductIds', newSelectedIds);
        setParsedSelectedProducts(false);
      } else {
        // Add current page products to existing selection
        const currentPageIds =
          productsData?.map((item) => item?.productVariants?.[0]?.id) ?? [];
        const newSelectedIds = [
          ...(assignedParsedProductIds ?? []),
          ...currentPageIds,
        ];

        onChange('assignedParsedProductIds', newSelectedIds);
        setParsedSelectedProducts(false);
      }
    },
    options: [
      {
        text: 'Select this Page',
        onClick: () => {
          setParsedSelectedProducts(false);
          const currentPageIds =
            productsData?.map((item) => item?.productVariants?.[0]?.id) || [];
          const newSelectedIds = Array.from(
            new Set([...(assignedParsedProductIds ?? []), ...currentPageIds])
          );

          onChange('assignedParsedProductIds', newSelectedIds);
        },
      },
      {
        text: 'Select all products',
        onClick: () => {
          setParsedSelectedProducts(true);
        },
      },
    ],
  };

  useEffect(() => {
    if (removeProductFromCampaignResponse?.isSuccess) {
      setParsedSelectedProducts(false);
      getCampaignProduct();
    }
  }, [removeProductFromCampaignResponse]);

  const columns = useReactTableCell(
    productList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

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
    composition: string,
    searchText?: string
  ) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' &&
      filter?.stockFilter === '' &&
      composition === '';
    if (checkNewFilters) {
      fetchProducts({
        workspaceId: workspace.id,
        params: {
          pageNo: searchAddPageNo,
          pageSize: searchAddPageSize,
        },
        body: {
          ...(!_.isUndefined(searchText)
            ? {}
            : !_.isEmpty(searchKey)
              ? { searchKey }
              : {}),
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
  const selectedFilters = React.useMemo(() => {
    return appliedFilters?.listInputItem
      ? Object.entries(appliedFilters.listInputItem)
      : [];
  }, [appliedFilters?.listInputItem]);

  const getFilterFn = () => {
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
    const findCollections = selectedFilters.find((x) => x[0] === 'Collections');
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
    return filterResult;
  };

  const getProduct = () => {
    const filterResult = getFilterFn();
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

  useEffect(() => {
    if (campaignProductsResponse?.data && campaignProductsResponse?.isSuccess) {
      const productsData = campaignProductsResponse?.data?.data?.products;
      setOpenProductsDrawer(false);
      onChange(
        'productsIds',
        productsData?.map((x) => x?.productVariants?.[0]?.productVariantId)
      );
      onChange('totalProducts', campaignProductsResponse?.data?.data?.total);
      onChange('productsData', campaignProductsResponse?.data?.data?.products);
    }
  }, [campaignProductsResponse]);

  useEffect(() => {
    getCampaignProduct();
  }, [
    selectedPrincipal.sellerId,
    skuCode,
    pageNo,
    pageSize,
    openProductUploadDrawer,
    campaignData?.selectedCampaignId,
  ]);

  useEffect(() => {
    getProduct();
  }, [
    searchAddPageNo,
    searchAddPageSize,
    openProductsDrawer,
    openProductsDrawer
      ? Object.keys(appliedFilters)?.length && appliedFilters
      : null,
  ]);

  useEffect(() => {
    if (!openProductsDrawer) {
      setSearchAddPageSize(pagination);
      setSearchAddPageNo(1);
    }
  }, [openProductsDrawer]);

  const onAddProductsToCampaign = async (
    productIds: number[],
    campaignId: string
  ) => {
    const formData = new FormData();
    const filterResult = getFilterFn();
    //@ts-ignore
    formData.append('sendNow', false);
    if (selectedAllProducts) {
      formData.append('isSelectAllProducts', 'true');
      formData.append(
        'productFilters',
        JSON.stringify(selectedFilters ? filterResult : {})
      );
    } else {
      const newProductIds = productIds?.filter(
        (id) => !campaignData.assignedProductIds?.includes(id?.toString())
      );
      if (newProductIds && !_.isEmpty(newProductIds)) {
        newProductIds.forEach((id) => {
          !_.isUndefined(id) &&
            formData.append('productVariants[]', id?.toString());
        });
      }
    }

    formData.append(
      'id',
      draftCampaignId ||
        campaignData?.selectedCampaignId ||
        journeyId ||
        campaignId
    );

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  const searchAddProducts = () => {
    if (
      (campaignData?.selectedCampaignId &&
        !_.isEmpty(campaignData?.selectedCampaignId)) ||
      journeyId ||
      campaignId
    ) {
      onAddProductsToCampaign(
        campaignData?.draftProductIds ?? [],
        draftCampaignId ||
          campaignData?.selectedCampaignId ||
          journeyId ||
          campaignId
      );
      onChange('draftProductIds', []);

      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      dispatch(clearAppliedFilter());
    }
  };

  const parsedColumns = useReactTableCell(
    parsedProductsList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    parsedCheckboxData
  );

  const setProductIds = (productIds: number[]) => {
    if (campaignData?.productsIds) {
      onChange('productIds', [
        ...campaignData?.productsIds?.filter(
          (x) => !productIds?.includes(Number(x))
        ),
      ]);
    }
  };

  const removeProduct = async (productIds: number[]) => {
    if (
      (campaignData?.selectedCampaignId &&
        !_.isEmpty(campaignData?.selectedCampaignId)) ||
      campaignId
    ) {
      await removeProductFromCampaign({
        campaignId: campaignId || campaignData?.selectedCampaignId || '',
        sellerWorkspaceId: workspace.id,
        body: {
          productVariantIds: productIds,
          ...(parsedSelectedProducts
            ? { isSelectAllProducts: true, productFilters: {} }
            : {}),
        },
      });
      setProductIds(productIds);
    }
  };

  const handleKeyEnter = () => {
    getCampaignProduct(searchKey);
  };

  const onSearchSelectEnter = () => {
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
      ''
    );
  };

  const handleCancelSearch = () => {
    getCampaignProduct();
  };

  const handleSearchSelectCancelSearch = () => {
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
      '',
      ''
    );
  };

  return {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
    selectedCategoryId,
    campaignProductsResponse,
    setSelectedCategoryId,
    productsData,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
    searchAddProducts,
    parsedColumns,
    removeProduct,
    isMappingLoading:
      createCampaignResponse?.isLoading || campaignProductsResponse?.isLoading,
    isCampaignProductLoading: campaignProductsResponse?.isLoading,
    isSearchAndAddProductLoading: productsResponse?.isLoading,
    handleKeyEnter,
    onSearchSelectEnter,
    handleCancelSearch,
    handleSearchSelectCancelSearch,
    selectedAllProducts,
    onClearSelection,
    parsedSelectedProducts,
    updateIntoSelectedPage,
  };
};
