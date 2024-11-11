import { useReactTableCell } from '@zonofi/seller-utilities';
import { productList } from '../configs/products';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

interface ProductListHookProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const useProductsList = (props: ProductListHookProps) => {
  const { campaignData, onChange } = props;
  const { productsIds } = campaignData;
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const workspace = useAppSelector(getWorkspace);
  const checkboxData = {
    checkboxIcon:
      productsIds.length > 0
        ? productsIds.length === productsResponse.data?.products.length
          ? SHARED_SVGS.CheckBoxZonoBlue
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (productsIds.length === productsResponse.data?.products.length) {
        onChange('productsIds', []);
      } else {
        const data =
          productsResponse.data?.products?.flatMap((item) =>
            item.productVariants.map((productVariant) =>
              productVariant.id.toString()
            )
          ) || [];
        onChange('productsIds', data);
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

  const fetchProductsList = () => {
    fetchProducts({
      workspaceId: workspace.id,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
      body: {},
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      fetchProducts({
        workspaceId: workspace.id,
        params: {},
        body: {
          searchKey: searchKey,
        },
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    fetchProductsList();
  }, [pageNo, pageSize]);

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      fetchProductsList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  return {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
  };
};
