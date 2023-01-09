import React, { useEffect } from 'react';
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
import { DocumentPickerWeb as DocumentPicker } from '@zonofi/seller-helpers';
import { AlertMessage } from '../AlertMessage';
import _ from 'lodash';
import { PrincipalHeader } from '../PrincipalHeader';
// import { useSearchParams } from 'react-router-dom';

const ProductsContainer = (props) => {
  const { getProductsListData, uploadProducts } = props;
  const state = useAppSelector(getProductsState);
  // const [searchParams] = useSearchParams();
  const salesPage = props?.route?.params?.salesView;

  const selectedLinkedWorkSpace =
    useAppSelector(getSelectedPrincipal)?.principalWorkspaceId;

  const getData = async () => {
    let obj = {
      workspaceId: selectedLinkedWorkSpace,
      // customerWorksapceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      // workspaceId: '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    };
    await getProductsListData(obj);
  };

  const pickDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      mapper: [],
    });
    return result;
  };

  const handleProductsUpload = async () => {
    const fileUploadResult = await pickDocuments();
    if (fileUploadResult.type !== 'fail') {
      await uploadProducts({
        files: fileUploadResult.output,
        onSuccess: onSuccess,
      });
    } else {
      AlertMessage('Product Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    AlertMessage('Product Upload', 'Upload Started', true);
  };

  useEffect(() => {
    if (!_.isEmpty(selectedLinkedWorkSpace)) {
      getData();
    }
  }, [selectedLinkedWorkSpace]);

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
        {salesPage ? <SalesHeader /> : <PrincipalHeader />}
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
      <UploadSalesFloatingNav handleProductsUpload={handleProductsUpload} />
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
  uploadProducts: productsOperations.uploadProductsCSV,
})(ProductsContainer);
