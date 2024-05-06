import { ProductsModal } from '@zonofi/commerce-products-stack';
import {
  CreateSchemeForm,
  SelectedProductsList,
  SchemesFloatingNav,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import {
  CreateSchemeInputs,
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
  SchemeActionButtons,
  SchemeTypes,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const CreateSchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [inputValues, setInputValues] = useState<CreateSchemeInputs>({
    promotionCode: '',
    name: '',
    startsAt: '',
    endsAt: '',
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
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const [openModal, setOpenModal] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const tokenValue = useAppSelector(getToken);

  const createScheme = () => {
    if (tokenValue) {
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        postButXGeyY({
          principalWorkspaceId: workspaceId,
          params: {
            promotionCode: inputValues.promotionCode,
            name: inputValues.name,
            startsAt: inputValues.startsAt,
            endsAt: inputValues.endsAt,
            SkusX: inputValues.SkusX,
            SkusY: inputValues.SkusY,
            qtyX: inputValues.qtyX,
            qtyY: inputValues.qtyY,
            enabled: true,
          },
        });
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        postProductDiscount({
          principalWorkspaceId: workspaceId,
          params: {
            promotionCode: inputValues.promotionCode,
            name: inputValues.name,
            startsAt: inputValues.startsAt,
            endsAt: inputValues.endsAt,
            minimumQty: inputValues.minimumQty,
            discountPercentage: inputValues.discountPercentage,
            skus: inputValues.skus,
            enabled: true,
          },
        });
      }
    }
  };

  useEffect(() => {
    if (inputValues) {
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        setIsValid(
          [
            inputValues.promotionCode,
            inputValues.name,
            inputValues.SkusX,
            inputValues.SkusY,
            inputValues.qtyX,
            inputValues.qtyY,
          ].filter((x) => _.isEmpty(x)).length === 0 &&
            Number(inputValues.qtyX) !== 0 &&
            Number(inputValues.qtyY) !== 0
        );
      }
      if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        setIsValid(
          [
            inputValues.promotionCode,
            inputValues.name,
            inputValues.minimumQty,
            inputValues.skus,
          ].filter((x) => _.isEmpty(x)).length === 0 &&
            inputValues.discountPercentage !== 0 &&
            Number(inputValues.minimumQty) !== 0
        );
      }
    }
  }, [inputValues, selectedScheme]);

  useEffect(() => {
    const skuCodes =
      selectedScheme === SchemeTypes.BUYXGETY
        ? selection === SchemeActionButtons.CONDITIONS
          ? inputValues?.SkusX ?? []
          : selection === SchemeActionButtons.ACTIONS
          ? inputValues?.SkusY ?? []
          : []
        : selectedScheme === SchemeTypes.PRODUCTDISCOUNT
        ? selection === SchemeActionButtons.CONDITIONS
          ? inputValues.skus ?? []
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
    inputValues?.SkusX,
    inputValues?.SkusY,
    inputValues?.skus,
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
          setIsEmpty(_.isEmpty(inputValues.SkusX));
        } else if (selection === SchemeActionButtons.ACTIONS) {
          setIsEmpty(_.isEmpty(inputValues.SkusY));
        }
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          setIsEmpty(_.isEmpty(inputValues.skus));
        }
      }
    }
  }, [
    responseSKUs,
    selectedScheme,
    selection,
    inputValues?.SkusX,
    inputValues?.SkusY,
    inputValues?.skus,
  ]);

  const goBack = () => {
    navigate(`${ROUTES.SALES_SCHEMES_SCREEN}`);
  };

  return (
    <>
      <LinearGradientCard cardStyle={{ flex: 1 }}>
        <CreateSchemeHeader
          goBack={goBack}
          onCreate={createScheme}
          isValid={isValid}
          loading={
            selectedScheme === SchemeTypes.BUYXGETY
              ? buyXGetYResponse.isLoading
              : SchemeTypes.PRODUCTDISCOUNT
              ? productDiscountRespone.isLoading
              : false
          }
        />
        <ScrollView
          // @ts-ignore
          style={{ height: '84vh' }}
          contentContainerStyle={{ justifyContent: 'space-between' }}
        >
          <View style={styles.container}>
            <CreateSchemeForm
              inputFormParams={inputValues}
              setInputFormParams={setInputValues}
            />
            {!(
              selectedScheme === SchemeTypes.PRODUCTDISCOUNT &&
              selection === SchemeActionButtons.ACTIONS
            ) && (
              <SelectedProductsList
                products={responseSKUs.data ?? []}
                inputFormParams={inputValues}
                setInputFormParams={setInputValues}
              />
            )}
          </View>
          {!responseSKUs.isLoading &&
            !(
              selectedScheme === SchemeTypes.PRODUCTDISCOUNT &&
              selection === SchemeActionButtons.ACTIONS
            ) && (
              <SchemesFloatingNav
                openProducts={() => setOpenModal(!openModal)}
                isEmpty={isEmpty}
              />
            )}
        </ScrollView>
      </LinearGradientCard>
      {openModal && (
        <ProductsModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          workspaceId={workspaceId}
          inputFormParams={inputValues}
          setInputFormParams={setInputValues}
          fromSchemes={true}
        />
      )}
    </>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: { paddingHorizontal: '3%', paddingTop: '1%' },
});
