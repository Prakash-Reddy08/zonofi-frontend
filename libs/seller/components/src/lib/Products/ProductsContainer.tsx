import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { ActivityIndicator, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';

// removed seller store

// import {
//   getEditState,
//   getFacetFilterState,
//   getProductsState,
//   getAppliedFilters,
//   getSelectedPrincipal,
//   linkedWorkspacesOperations,
//   Products,
//   productsOperations,
//   useAppSelector,
//   userOperations,
//   editProductDetailsData,
//   dispatch,
// } from '@zonofi/seller-store';
import SalesHeader from '../SalesHeader/SalesHeader';
import ProductsTable from './ProductsTable';
import UploadSalesFloatingNav from './UploadSalesFloatingNav';
import ProductsHeader from './ProductsHeader';
import { DocumentPickerWeb as DocumentPicker } from '@zonofi/seller-helpers';
import { AlertMessage } from '../AlertMessage';
import _ from 'lodash';
import { PrincipalHeader } from '../PrincipalHeader';
import { AppliedSmartFilterView } from '../SmartFilter';

interface facet {
  id: number;
  parentId: number;
  selected: boolean;
  value: string;
}

interface facetFilter {
  facetId: number;
  facetValueId: number[];
}
const ProductsContainer = (props) => {
  const { getProductsListData, uploadProducts, workspaceId } = props;
  // const state = useAppSelector(getProductsState);
  // const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const salesPage = props?.route?.params?.salesPage;
  // const [response, setResponse] = useState<Products>();
  const [pageNo, setPageNo] = useState(1);
  const [searchKey, setSearchKey] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  // const editProductDetails = useAppSelector(getEditState);
  const [editableView, setEditableView] = useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [emptyView, setEmptyView] = useState(false);
  const [showAppliedFilter, setShowAppliedFilter] = useState(false);
  const pageSize = 20;
  const onCreate = () => {
    setIsOpen(true);
    setEditableView(true);
    setEmptyView(true);
  };
  // const getData = async (facetFilter?: facetFilter[]) => {
  //   const obj = salesPage
  //     ? {
  //         workspaceId: workspaceId,
  //         pageNo: pageNo,
  //         pageSize: pageSize,
  //         searchKey: searchKey,
  //         includeFacets: true,
  //         facetFilter: facetFilter,
  //       }
  //     : {
  //         workspaceId: selectedPrincipal?.principalWorkspaceId,
  //         customerWorksapceId: selectedPrincipal?.workspaceId,
  //         pageNo: pageNo,
  //         pageSize: pageSize,
  //         searchKey: searchKey,
  //         includeFacets: true,
  //         facetFilter: facetFilter,
  //       };

  //   const res = await getProductsListData(obj);
  //   setResponse(res);
  // };
  // const pickDocuments = async () => {
  //   const result = await DocumentPicker.getCSVDocumentAsync({
  //     type: 'text/csv',
  //     mapper: [],
  //   });
  //   return result;
  // };

  // const handleProductsUpload = async () => {
  //   const fileUploadResult = await pickDocuments();
  //   if (fileUploadResult.type !== 'fail') {
  //     await uploadProducts({
  //       files: fileUploadResult.output,
  //       onSuccess: onSuccess,
  //     });
  //   } else {
  //     AlertMessage('Product Upload Issue', 'Please upload csv file only');
  //   }
  // };

  // const onSuccess = () => {
  //   AlertMessage('Product Upload', 'Upload Started', true);
  // };
  // const appliedFilters = useAppSelector(getAppliedFilters);

  // useEffect(() => {
  //   let temp: facet[] = [];
  //   appliedFilters?.listInputItem &&
  //     Object.values(appliedFilters?.listInputItem)?.map(
  //       (x) => (temp = [...temp, ...x])
  //     );
  //   const tempArr = temp?.map((x) => {
  //     if (x?.selected) {
  //       return { facetId: x?.parentId, facetValueId: [x?.id] };
  //     } else {
  //       return null;
  //     }
  //   });

  //   const filterResult = tempArr?.filter((x) => !_.isNull(x));
  //   getData(filterResult);
  //   if (!_.isEmpty(filterResult)) {
  //     setShowAppliedFilter(true);
  //   } else {
  //     setShowAppliedFilter(false);
  //   }
  // }, [
  //   pageNo,
  //   searchKey,
  //   workspaceId,
  //   selectedPrincipal,
  //   editProductDetails,
  //   appliedFilters,
  //   showAppliedFilter,
  // ]);

  // useEffect(() => {
  //   setPageNo(1);
  // }, [searchKey]);
  // return (
  //   <LinearGradient
  //     colors={['#21222B', '#000000']}
  //     start={{ y: 0.0, x: 0.0 }}
  //     end={{ y: 1.0, x: 0.0 }}
  //     style={{
  //       width: '100%',
  //       height: '100%',
  //     }}
  //   >
  //     {/* <View style={styles.header}>
  //       {salesPage ? <SalesHeader onCreate={onCreate} /> : <PrincipalHeader />}
  //     </View> */}
  //     <ProductsHeader
  //       records={state?.product?.length}
  //       pageNo={pageNo}
  //       setPageNo={setPageNo}
  //       startRecord={response?.startRecord ?? 0}
  //       endRecord={response?.endRecord ?? 0}
  //       totalRecords={response?.total ?? 0}
  //       lastPage={Math.ceil(response?.total / pageSize)}
  //       isSearchActive={isSearchActive}
  //       setIsSearchActive={setIsSearchActive}
  //       searchKey={searchKey}
  //       setSearchKey={setSearchKey}
  //     />
  //     {showAppliedFilter && <AppliedSmartFilterView />}

  //     {state?.productLoadingState ? (
  //       <div style={{ height: '80%' }}>
  //         <ProductsTable
  //           workspaceId={
  //             salesPage ? workspaceId : selectedPrincipal?.principalWorkspaceId
  //           }
  //           editIcon={salesPage}
  //           isOpen={isOpen}
  //           setIsOpen={setIsOpen}
  //           editableView={editableView}
  //           setEditableView={setEditableView}
  //           emptyView={emptyView}
  //           setEmptyView={setEmptyView}
  //         />
  //       </div>
  //     ) : (
  //       <View style={{ marginTop: '21%' }}>
  //         <ActivityIndicator size="large" color="#fff" {...props} />
  //       </View>
  //     )}
  //     {salesPage
  //       ? !isOpen && (
  //           <div style={{ zIndex: 99999 }}>
  //             <UploadSalesFloatingNav
  //               handleProductsUpload={handleProductsUpload}
  //             />
  //           </div>
  //         )
  //       : null}
  //   </LinearGradient>
  // );
  return null
};

const styles = EStyleSheet.create({
  header: {
    zIndex: 9999,
  },
});

const mapStateToProps = (state) => {
  // const user = userOperations.getUser();
  // const workspaceData = user.workspaceId;
  // return {
  //   workspaceId: workspaceData,
  //   userData: user,
  // };
};
// export default connect(mapStateToProps, {
  // getProductsListData: productsOperations.getProducts,
  // uploadProducts: productsOperations.uploadProductsCSV,
// })(ProductsContainer);

export default ProductsContainer
