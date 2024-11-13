import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { BuyerToSellerStackNavProps } from '../../navigation';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import {
  getWorkspace,
  useAppSelector,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const SelectProductScreen: React.FC<
  BuyerToSellerStackNavProps<'SelectProductScreen'>
> = ({ navigation }) => {
  const [productVariantsData, setProductVariantsData] = useState<any[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);

  const workspace = useAppSelector(getWorkspace);
  const { principal } = workspace ?? [];

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [getProductsByBuyerApi, getProductsByBuyerApiResponse] =
    useLazyGetProductsByBuyerQuery();

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    getProductsByBuyerApi({
      sellerWorkspaceId: principal[0]?.principalWorkspaceId,
      customerId: principal[0]?.inviteId,
      pageNo: pageNo,
      pageSize: 20,
    });
  }, [pageNo]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !getProductsByBuyerApiResponse.isFetching &&
      getProductsByBuyerApiResponse?.data?.productVariants
    ) {
      const currentPageNo = getProductsByBuyerApiResponse?.originalArgs?.pageNo;

      setProductVariantsData((prevData) => {
        if (currentPageNo === 1) {
          return getProductsByBuyerApiResponse?.data?.productVariants ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [
              ...prevData,
              ...(getProductsByBuyerApiResponse?.data?.productVariants ?? []),
            ];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [getProductsByBuyerApiResponse, config]);

  useEffect(() => {
    paginate(
      getProductsByBuyerApiResponse,
      getProductsByBuyerApiResponse?.data?.productVariants,
      () => {}
    );
  }, [getProductsByBuyerApiResponse]);

  const handleEndReached = () => {
    if (!isEmpty(getProductsByBuyerApiResponse?.data?.productVariants)) {
      nextPage();
    }
  };

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.SELECT_PRODUCTS}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
    </View>
  );
};
