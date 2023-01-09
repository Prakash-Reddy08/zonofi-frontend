import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { ActivityIndicator, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  getProductsState,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  Products,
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

const ProductsContainer = (props) => {
  const { getProductsListData, uploadProducts } = props;
  const state = useAppSelector(getProductsState);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const linkedWorkspaceId = selectedPrincipal?.id;
  const salesPage = props?.route?.params?.salesView;
  const [response, setResponse] = useState<Products>();
  const [pageNo, setPageNo] = useState(1);
  const [searchKey, setSearchKey] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const pageSize = 10;
  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(linkedWorkspaceId);
  const selectedLinkedWorkSpace =
    useAppSelector(getSelectedPrincipal)?.principalWorkspaceId;

  const getData = async () => {
    let obj = salesPage
      ? {
          workspaceId: selectedLinkedWorkSpace,
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey: searchKey,
        }
      : {
          workspaceId: selectedLinkedWorkSpace,
          customerWorksapceId: linkedWorkspace?.clientWorkspaceId,
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey: searchKey,
        };
    const res = await getProductsListData(obj);
    setResponse(res);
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
  }, [selectedLinkedWorkSpace, pageNo, searchKey]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey]);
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
      <ProductsHeader
        records={state?.product?.length}
        pageNo={pageNo}
        setPageNo={setPageNo}
        startRecord={response?.startRecord ?? 0}
        endRecord={response?.endRecord ?? 0}
        totalRecords={response?.total ?? 0}
        lastPage={Math.ceil(response?.total / pageSize)}
        isSearchActive={isSearchActive}
        setIsSearchActive={setIsSearchActive}
        searchKey={searchKey}
        setSearchKey={setSearchKey}
      />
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
    zIndex: 9999,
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
