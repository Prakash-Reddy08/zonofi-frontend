import React, { useEffect } from 'react';
import { ReorderHeader } from '../common';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  ErrorVariants,
  getReOrderCustomerId,
  getReOrderProductsList,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updateReOrderProductList,
  useAppSelector,
  useGetLoggedInUserType,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { OrderedProductsInfoCard } from './ordered-product-card-info';
import { ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { ViewCart } from '../common/bottom-view-cart-card';
import { InviteUserType } from '../types';
import { Strings } from '../locales';
import { getFormattedAmount, isIos } from '@zonofi/common';

interface Props {
  handleCloseModalPress?: () => void;
}

export const ReorderDetails: React.FC<Props> = ({ handleCloseModalPress }) => {
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const productList = useAppSelector(getReOrderProductsList);
  const reOrderCustomerId = useAppSelector(getReOrderCustomerId);
  const productsCount = productList?.filter((i) => i?.selected)?.length;
  const workspaceId = useAppSelector(getWorkspaceId);
  const isNotDistributor =
    useGetLoggedInUserType() !== InviteUserType.DISTRIBUTOR;
  const navigation = useNavigation();

  const searchedKey = useAppSelector(getSearchKey);
  const principalWorkspaceDetails = useAppSelector(getSelectedPrincipalAccount);

  const onReorder = () => {
    const lines = [];
    if (productList?.length > 0) {
      productList?.map((i) => {
        if (i?.selected) {
          lines.push({
            productVariantId: i?.productVariantId,
            quantity: i?.quantity,
          });
        }
      });

      addToCartAPI({
        body: {
          source: 'manual',
          customerId: reOrderCustomerId || principalWorkspaceDetails?.inviteId,
          sellerWorkspaceId: isNotDistributor
            ? workspaceId
            : principalWorkspaceDetails?.principalWorkspaceId,
          lines: lines,
        },
        sellerWorkspaceId: isNotDistributor
          ? workspaceId
          : principalWorkspaceDetails?.principalWorkspaceId,
      });
    }
  };

  useEffect(() => {
    if (
      addToCartAPIResponse?.isSuccess &&
      !addToCartAPIResponse?.isUninitialized
    ) {
      if (addToCartAPIResponse?.data?.orders?.length !== 0) {
        let count = 0;
        addToCartAPIResponse?.data?.orders?.forEach((order) => {
          count += order?.orderLine?.length;
        });
        handleCloseModalPress?.();
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
          screen: ZONOAPPROUTES.REORDER_SUCCESS_SCREEN,
          params: {
            skuCount: String(count),
          },
        });
      }
      if (addToCartAPIResponse?.data?.errors?.length !== 0) {
        const failedProducts = [];
        addToCartAPIResponse?.data?.errors?.forEach((error) => {
          const errStatus = error?.msg;
          const pvId = error?.productVariantId;
          const product = productList?.find((line) => {
            return line?.productVariantId === Number(pvId);
          });
          failedProducts.push({
            name: product?.title,
            status: errStatus,
          });
        });
        handleCloseModalPress?.();
        dispatch(
          showToast({
            message: failedProducts?.length
              ? `${failedProducts?.length} products failed.`
              : Strings.SOMETHING_WENT_WRONG,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      }
      dispatch(updateReOrderProductList([]));
    }
  }, [addToCartAPIResponse]);

  const totalValue = () => {
    let totalWithTax = 0;
    productList?.map((i) => {
      if (i?.selected) {
        totalWithTax += Number(i?.price) * Number(i?.quantity);
      }
    });
    return getFormattedAmount(totalWithTax);
  };

  return (
    <>
      <ReorderHeader handleCloseModalPress={() => handleCloseModalPress?.()} />
      <View style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[
            globalStyles.p20,
            globalStyles.pT5,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View>
            {productList
              ?.filter(
                (i) =>
                  i?.skuCode?.toString()?.includes(String(searchedKey)) ||
                  i?.title?.includes(String(searchedKey))
              )
              ?.map((item, index) => {
                return <OrderedProductsInfoCard item={item} index={index} />;
              })}
          </View>
        </ScrollView>
        <ViewCart
          totalSkuCounts={productsCount}
          totalOrderValue={totalValue()}
          onPress={() => onReorder()}
          screen="reorder"
          disabled={productsCount === 0}
          buttonText={Strings.ADD_TO_CART}
          gradientColors={
            productsCount === 0
              ? [
                  colors['lightTheme'].disabledGrey,
                  colors['lightTheme'].disabledGrey,
                ]
              : [colors['lightTheme'].black, colors['lightTheme'].black]
          }
          gradientStyles={[
            isIos() ? globalStyles.posBottom30 : globalStyles.posBottom12,
            isIos() ? globalStyles.pV18 : globalStyles.pV16,
          ]}
        />
      </View>
    </>
  );
};
