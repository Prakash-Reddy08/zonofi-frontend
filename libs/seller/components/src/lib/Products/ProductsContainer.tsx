import React from 'react';
import { useEffect } from 'react';
import { connect } from 'react-redux';
import { ActivityIndicator, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  getProductsState,
  getSelectedPrincipal,
  productsOperations,
  useAppSelector,
  userOperations,
} from '@zonofi/seller-store';
import SalesHeader from '../SalesHeader/SalesHeader';
import ProductsTable from './ProductsTable';
import UploadSalesFloatingNav from './UploadSalesFloatingNav';
import ProductsHeader from './ProductsHeader';

const ProductsContainer = (props) => {
  const { getProductsListData, workspaceId, isloading } = props;
  const principalWorkspaceId = useAppSelector(getSelectedPrincipal);
  const state = useAppSelector(getProductsState);

  const getData = async () => {
    let obj = {
      // workspaceId: principalWorkspaceId,
      workspaceId: 'f309ae7a-f78a-42fa-a411-333741446714',
    };

    const response = await getProductsListData(obj);
    console.log(response, 'response');
  };
  console.log(state?.productLoadingState, 'productLoadingState');
  useEffect(() => {
    getData();
  }, [workspaceId]);
  return (
    <LinearGradient
      colors={['#21222B', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <SalesHeader />
      </View>
      <ProductsHeader records={state?.product?.length} />
      {state?.productLoadingState ? (
        <div style={{ overflowY: 'scroll', overflowX: 'hidden' }}>
          <ProductsTable />
        </div>
      ) : (
        <View style={{ marginTop: '21%' }}>
          <ActivityIndicator size="large" color="#fff" {...props} />
        </View>
      )}
      <UploadSalesFloatingNav />
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '7%',
    flexDirection: 'row',
  },
});

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  const workspaceData = user.workspaceId;
  return {
    workspaceId: workspaceData,
    userData: user,
  };
};
export default connect(mapStateToProps, {
  getProductsListData: productsOperations.getProducts,
})(ProductsContainer);
