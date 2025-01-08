import {
  getImageSearchKey,
  getSelectedPrincipal,
  getWorkspaceId,
  ImageSearchKey,
  MatchedProductResponse,
  ProductVariants,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { UploadProductImageToBotApi } from '../../helpers/upload-product-image-to-bot';
import { mapMatchProductToProductVariant } from '../../helpers';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';

export const useGetImageSearchProductList = () => {
  const imageSearchKey = useAppSelector(getImageSearchKey);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [productList, setProductList] = React.useState<
    (string | ProductVariants)[]
  >([]);

  const [totalCount, setTotalCount] = React.useState(0);

  const [isLoading, setIsLoading] = React.useState(false);
  const [isError, setIsError] = React.useState(false);
  const sellerWorkspaceId = React.useMemo(
    () => selectedPrincipal?.principalWorkspaceId || workspaceId,
    [selectedPrincipal?.principalWorkspaceId, workspaceId]
  );

  const fetchData = React.useCallback(
    async (image: ImageSearchKey) => {
      setIsLoading(true);
      setIsError(false);
      try {
        UploadProductImageToBotApi(
          sellerWorkspaceId,
          image.path,
          image.type,
          image.width || ACTUAL_WIDTH,
          image.height || ACTUAL_HEIGHT,
          (response: MatchedProductResponse) => {
            const modifiedResponse =
              response?.items?.matches
                ?.filter((item) => item.matchedProducts.length)
                .flatMap((item) => [
                  `${item.matchedProducts.length} Result Found For  “${item.originalInput.title}”`,
                  ...(item.matchedProducts.map(
                    mapMatchProductToProductVariant
                  ) || []),
                ]) || [];

            setTotalCount(response?.items?.totalMatches);
            setProductList(modifiedResponse);
            setIsLoading(false);
          },
          (error) => {
            console.log('error occured => ', error);
            setIsError(true);
            setIsLoading(false);
          }
        );
      } catch (e) {
        console.log('error occured => ', e);
      }
    },
    [sellerWorkspaceId]
  );

  React.useEffect(() => {
    if (imageSearchKey?.path) {
      fetchData(imageSearchKey);
    } else {
      setIsError(false);
      setIsLoading(false);
    }
  }, [imageSearchKey, fetchData]);

  return {
    response: productList,
    isLoading,
    isError,
    totalCount,
  };
};
