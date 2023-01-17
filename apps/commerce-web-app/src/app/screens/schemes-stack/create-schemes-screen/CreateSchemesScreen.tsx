import { ProductsModal } from '@zonofi/commerce-products-stack';
import {
  CreateSchemeForm,
  SelectedProductsList,
  SchemesFloatingNav,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import {
  CreateBuyXGetYRequest,
  getPrincipalWorkspaceDetails,
  getSelectedScheme,
  getSelectedTab,
  useAppSelector,
  useCreateBuyXGetYMutation,
  useGetProductsBySKUIdsMutation,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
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
    useState<CreateBuyXGetYRequest>();
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [postButXGeyY, buyXGetYResponse] = useCreateBuyXGetYMutation();
  const [fetchSKUs, responseSKUs] = useGetProductsBySKUIdsMutation();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId =
    searchParams?.get('swid') || principalWorkspaceDetails?.sellerId;
  const [openModal, setOpenModal] = useState(false);

  const createScheme = () => {
    if (selectedScheme === SchemeTypes.BUYXGETY) {
      postButXGeyY({
        principalWorkspaceId: workspaceId,
        params: { ...buyXGetYInputValues, enabled: true },
      });
    }
  };

  useEffect(() => {
    console.log(buyXGetYInputValues, 'schemes');
  }, [buyXGetYInputValues]);

  useEffect(() => {
    let skuCodes =
      selectedScheme === SchemeTypes.BUYXGETY
        ? selection === SchemeActionButtons.CONDITIONS
          ? buyXGetYInputValues?.SkusX ?? []
          : selection === SchemeActionButtons.ACTIONS
          ? buyXGetYInputValues?.SkusY ?? []
          : []
        : [];
    fetchSKUs({
      body: {
        skuCodes: skuCodes,
      },
      workspaceId: workspaceId,
    });
  }, [
    selectedScheme,
    selection,
    workspaceId,
    buyXGetYInputValues?.SkusX,
    buyXGetYInputValues?.SkusY,
  ]);

  const navigateToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
        fromSchemes: true,
      },
    });
  };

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
    <LinearGradientCard cardStyle={{ flex: 1, height: '100%' }}>
      <CreateSchemeHeader goBack={goBack} onCreate={createScheme} />
      <View style={styles.container}>
        <CreateSchemeForm
          inputFormParams={buyXGetYInputValues}
          setInputFormParams={setBuyXGetYInputValues}
        />
        <SelectedProductsList
          products={responseSKUs.data ?? []}
          inputFormParams={buyXGetYInputValues}
          setInputFormParams={setBuyXGetYInputValues}
        />
      </View>
      {selection !== SchemeActionButtons.RULEINFO && (
        <SchemesFloatingNav
          openProducts={() => setOpenModal(true)}
          isEmpty={responseSKUs.data ? responseSKUs.data?.length === 0 : true}
        />
      )}
      <ProductsModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        workspace={workspaceId}
        inputFormParams={buyXGetYInputValues}
        setInputFormParams={setBuyXGetYInputValues}
      />
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: '3%', paddingTop: '1%' },
});
