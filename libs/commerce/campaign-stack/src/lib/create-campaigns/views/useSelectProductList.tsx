import {
  getAppliedFilters,
  getPaginationKey,
  getSearchActiveScreen,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useGetCampaignProductsMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { CampaignDataProps } from '../CreateCampaigns';
import { useState, useEffect } from 'react';
import { parsedProductList } from '../configs/parsedProducts';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useSearchParams } from 'react-router-dom';
import { productList } from '../configs/products';
import { SHARED_SVGS } from '@zonofi/shared';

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
  const [campaignProduct, campaignProductResponse] =
    useGetCampaignProductsMutation();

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
        productsListResponse?.data?.products
          ?.filter(
            (x) => !assignedProductIds?.includes(x?.id?.toString())
            // && !(x?.isActive === 0)
          )
          ?.map((item) => item.id) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        productsIds.includes(id.toString())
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
        productsListResponse?.data?.products
          ?.filter(
            (x) => !assignedProductIds?.includes(x?.id?.toString())
            // && !(x?.isActive === 0)
          )
          ?.map((item) => item.id) || [];

      if (
        currentPageIds?.every((id) => draftProductIds?.includes(id.toString()))
      ) {
        // Deselect only the customers from current page
        const currentPageIds = productsListResponse?.data?.products
          ?.filter(
            (x) => !assignedProductIds?.includes(x?.id?.toString())
            // && !(x?.isActive === 0)
          )
          ?.map((item) => item.id);
        const newSelectedIds = draftProductIds?.filter(
          (id) => !currentPageIds?.includes(Number(id))
        );
        onChange('draftProductIds', newSelectedIds);
      } else {
        // Add current page customers to existing selection
        const currentPageIds =
          productsListResponse?.data?.products
            ?.filter(
              (x) => !assignedProductIds?.includes(x?.id?.toString())
              // && !(x?.isActive === 0)
            )
            ?.map((item) => item.id) ?? [];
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
    if (campaignProductResponse?.data && campaignProductResponse?.isSuccess) {
      const productData = campaignProductResponse?.data?.data?.products;
      setOpenProductsDrawer && setOpenProductsDrawer(false);
      onChange(
        'productsIds',
        productData?.map((x) => x?.id?.toString())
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
    isMappingLoading:
      campaignProductResponse?.isLoading || campaignProductResponse?.isLoading,
  };
};
