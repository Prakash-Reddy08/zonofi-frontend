import { ProductsModal } from '@zonofi/commerce-products-stack';
import {
  CreateSchemeForm,
  SelectedProductsList,
  SchemesFloatingNav,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import {
  addToken,
  CreateSchemeInputs,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedScheme,
  getSelectedTab,
  getToken,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useCreateProductDiscountMutation,
  useGetProductsBySKUIdsMutation,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  LoadingSpinner,
  SchemeActionButtons,
  SchemeTypes,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const CreateSchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [buyXGetYInputValues, setBuyXGetYInputValues] =
    useState<CreateSchemeInputs>({
      name: '',
      startsAt: '',
      endsAt: '',
      qtyX: '',
      qtyY: '',
      SkusX: [],
      SkusY: [],
    });
  const [productDiscountInputValues, setProductDiscountInputValues] =
    useState<CreateSchemeInputs>({
      name: '',
      startsAt: '',
      endsAt: '',
      minimumQty: '',
      discountPercentage: 0,
      skus: [],
    });
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [postButXGeyY, buyXGetYResponse] = useCreateBuyXGetYMutation();
  const [postProductDiscount, productDiscountRespone] =
    useCreateProductDiscountMutation();
  const [fetchSKUs, responseSKUs] = useGetProductsBySKUIdsMutation();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId =
    searchParams?.get('swid') || principalWorkspaceDetails?.sellerId;
  const [openModal, setOpenModal] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const token = searchParams.get('token');
  const tokenValue = useAppSelector(getToken);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  const createScheme = () => {
    if (tokenValue) {
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        postButXGeyY({
          principalWorkspaceId: workspaceId,
          params: {
            name: buyXGetYInputValues.name,
            startsAt: buyXGetYInputValues.startsAt,
            endsAt: buyXGetYInputValues.endsAt,
            SkusX: buyXGetYInputValues.SkusX,
            SkusY: buyXGetYInputValues.SkusY,
            qtyX: buyXGetYInputValues.qtyX,
            qtyY: buyXGetYInputValues.qtyY,
            enabled: true,
          },
        });
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        postProductDiscount({
          principalWorkspaceId: workspaceId,
          params: {
            name: productDiscountInputValues.name,
            startsAt: productDiscountInputValues.startsAt,
            endsAt: productDiscountInputValues.endsAt,
            minimumQty: productDiscountInputValues.minimumQty,
            discountPercentage: productDiscountInputValues.discountPercentage,
            skus: productDiscountInputValues.skus,
            enabled: true,
          },
        });
      }
    }
  };

  useEffect(() => {
    if (selectedScheme === SchemeTypes.BUYXGETY && buyXGetYInputValues) {
      setIsValid(
        [
          buyXGetYInputValues.name,
          buyXGetYInputValues.SkusX,
          buyXGetYInputValues.SkusY,
          buyXGetYInputValues.qtyX,
          buyXGetYInputValues.qtyY,
        ].filter((x) => _.isEmpty(x)).length === 0 &&
          Number(buyXGetYInputValues.qtyX) !== 0 &&
          Number(buyXGetYInputValues.qtyY) !== 0
      );
    }
    if (
      selectedScheme === SchemeTypes.PRODUCTDISCOUNT &&
      productDiscountInputValues
    ) {
      setIsValid(
        [
          productDiscountInputValues.name,
          productDiscountInputValues.minimumQty,
          productDiscountInputValues.skus,
        ].filter((x) => _.isEmpty(x)).length === 0 &&
          productDiscountInputValues.discountPercentage !== 0 &&
          Number(productDiscountInputValues.minimumQty) !== 0
      );
    }
  }, [productDiscountInputValues, buyXGetYInputValues, selectedScheme]);

  useEffect(() => {
    let skuCodes =
      selectedScheme === SchemeTypes.BUYXGETY
        ? selection === SchemeActionButtons.CONDITIONS
          ? buyXGetYInputValues?.SkusX ?? []
          : selection === SchemeActionButtons.ACTIONS
          ? buyXGetYInputValues?.SkusY ?? []
          : []
        : selectedScheme === SchemeTypes.PRODUCTDISCOUNT
        ? selection === SchemeActionButtons.CONDITIONS
          ? productDiscountInputValues.skus ?? []
          : []
        : [];
    if (tokenValue) {
      fetchSKUs({
        body: {
          skuCodes: skuCodes,
        },
        workspaceId: workspaceId,
      });
    }
  }, [
    selectedScheme,
    selection,
    workspaceId,
    buyXGetYInputValues?.SkusX,
    buyXGetYInputValues?.SkusY,
    productDiscountInputValues.skus,
    tokenValue,
  ]);

  useEffect(() => {
    if (buyXGetYResponse.isSuccess && buyXGetYResponse.data) {
      goBack();
    }
    if (productDiscountRespone.isSuccess && productDiscountRespone.data) {
      goBack();
    }
  }, [buyXGetYResponse, productDiscountRespone]);

  useEffect(() => {
    if (responseSKUs.isSuccess && responseSKUs.data) {
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          setIsEmpty(_.isEmpty(buyXGetYInputValues.SkusX));
        } else if (selection === SchemeActionButtons.ACTIONS) {
          setIsEmpty(_.isEmpty(buyXGetYInputValues.SkusY));
        }
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          setIsEmpty(_.isEmpty(productDiscountInputValues.skus));
        }
      }
    }
  }, [
    responseSKUs,
    selectedScheme,
    selection,
    buyXGetYInputValues.SkusX,
    buyXGetYInputValues.SkusY,
    productDiscountInputValues.skus,
  ]);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  useEffect(() => {
    sendMessageToMainApp({ createScheme: true });
  }, []);

  const goBack = () => {
    navigate(`${ROUTES.SCHEMES_SCREEN}`);
  };

  return (
    <>
      <LinearGradientCard cardStyle={{ flex: 1 }}>
        <CreateSchemeHeader
          goBack={goBack}
          onCreate={createScheme}
          isValid={isValid}
        />
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View style={styles.container}>
            <CreateSchemeForm
              inputFormParams={
                selectedScheme === SchemeTypes.PRODUCTDISCOUNT
                  ? productDiscountInputValues
                  : buyXGetYInputValues
              }
              setInputFormParams={
                selectedScheme === SchemeTypes.PRODUCTDISCOUNT
                  ? setProductDiscountInputValues
                  : setBuyXGetYInputValues
              }
            />
            {responseSKUs.isLoading ? (
              <View style={{ height: '100%', justifyContent: 'center' }}>
                <LoadingSpinner size={'large'} />
              </View>
            ) : (
              !(
                selectedScheme === SchemeTypes.PRODUCTDISCOUNT &&
                selection === SchemeActionButtons.ACTIONS
              ) && (
                <SelectedProductsList
                  products={responseSKUs.data ?? []}
                  inputFormParams={
                    selectedScheme === SchemeTypes.PRODUCTDISCOUNT
                      ? productDiscountInputValues
                      : buyXGetYInputValues
                  }
                  setInputFormParams={
                    selectedScheme === SchemeTypes.PRODUCTDISCOUNT
                      ? setProductDiscountInputValues
                      : setBuyXGetYInputValues
                  }
                />
              )
            )}
          </View>
          {!responseSKUs.isLoading &&
            !(
              selectedScheme === SchemeTypes.PRODUCTDISCOUNT &&
              selection === SchemeActionButtons.ACTIONS
            ) && (
              <SchemesFloatingNav
                openProducts={() => setOpenModal(true)}
                isEmpty={isEmpty}
              />
            )}
        </View>
      </LinearGradientCard>
      {openModal && (
        <ProductsModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          workspaceId={workspaceId}
          inputFormParams={
            selectedScheme === SchemeTypes.PRODUCTDISCOUNT
              ? productDiscountInputValues
              : buyXGetYInputValues
          }
          setInputFormParams={
            selectedScheme === SchemeTypes.PRODUCTDISCOUNT
              ? setProductDiscountInputValues
              : setBuyXGetYInputValues
          }
          fromSchemes={true}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: '3%', paddingTop: '1%' },
});
