import {
  CreateSchemeForm,
  SelectedProductsList,
  SchemesFloatingNav,
} from '@zonofi/commerce-schemes-stack';
import { LinearGradientCard, SchemeActionButtons } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const CreateSchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selection, setSelection] = useState<SchemeActionButtons>(
    SchemeActionButtons.RULEINFO
  );
  const navigateToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: '',
      },
    });
  };
  return (
    <LinearGradientCard cardStyle={styles.container}>
      <CreateSchemeForm selection={selection} setSelection={setSelection} />
      <SelectedProductsList />
      <SchemesFloatingNav
        navigateToProducts={navigateToProducts}
        isEmpty={false}
      />
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: '5%', paddingTop: '1%' },
});
