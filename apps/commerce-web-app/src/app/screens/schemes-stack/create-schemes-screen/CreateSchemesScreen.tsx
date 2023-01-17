import {
  CreateSchemeForm,
  SelectedProductsList,
  SchemesFloatingNav,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import {
  getBuyXGetYInputs,
  getPrincipalWorkspaceDetails,
  getSelectedScheme,
  getSelectedTab,
  useAppSelector,
  useCreateBuyXGetYMutation,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  SchemeActionButtons,
  SchemeTypes,
} from '@zonofi/shared';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const CreateSchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workspaceId =
    useAppSelector(getPrincipalWorkspaceDetails).sellerId ||
    searchParams.get('swid');
  const buyXGetYInputValues = useAppSelector(getBuyXGetYInputs);
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [postButXGeyY, BuyXGetYResponse] = useCreateBuyXGetYMutation();

  const createScheme = () => {
    if (selectedScheme === SchemeTypes.BUYXGETY) {
      postButXGeyY({
        principalWorkspaceId: workspaceId,
        params: { ...buyXGetYInputValues, enabled: true },
      });
    }
  };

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
        <CreateSchemeForm />
        <SelectedProductsList />
      </View>
      {selection !== SchemeActionButtons.RULEINFO && (
        <SchemesFloatingNav
          navigateToProducts={navigateToProducts}
          isEmpty={true}
        />
      )}
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: '3%', paddingTop: '1%' },
});
