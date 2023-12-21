import { SVGS } from '@zonofi/commerce-design-system';
import { ProductsList } from '@zonofi/commerce-masters-stack';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  EditLineData,
  POLineData,
  ProductVariants,
  getActivePOOrderLines,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  useAppSelector,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { Modal, Text, View } from 'react-native';
import { useSearchParams } from 'react-router-dom';

interface AddProductDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  editableData: EditLineData[];
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => void;
}

export const AddProductDrawer: React.FC<AddProductDrawerProps> = ({
  open,
  closeDrawer,
  editableData,
  updateEditableData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columnConfig = UseTableConfigSelector('AddProductToOrder');
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');

  const [fetchProducts, productsResponse] = useGetCfaProductsListMutation();
  const [productSearch, productSearchResponse] =
    useGetCfaProductsListMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const pagination = useAppSelector(getPaginationKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const orderLines = useAppSelector(getActivePOOrderLines);

  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [skuCode, setSkuCode] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    if (customerId && open) {
      fetchProducts({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          customerId: customerId,
        },
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
          customerId: customerId,
        },
      });
    }
  }, [customerId, open]);

  useEffect(() => {
    if (productsResponse?.data && productsResponse?.data?.products) {
      let temp: ProductVariants[] = [];
      productsResponse?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = _.isArray(productsResponse?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        const productInCart =
          orderLines.find(
            (x: POLineData) =>
              x?.productVariantId === (object?.id || object?.productVariantId)
          )?.quantity || 0;
        return { ...object, id: object.id, productInCart };
      });
      setProductsData(data);
    }
  }, [productsResponse]);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '70%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        <View
          style={{
            paddingVertical: 20,
            paddingHorizontal: 25,
            flex: 1,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 20,
                  marginBottom: 3,
                  ...theme.fontConfig.bold,
                }}
              >
                Add Product to Order
              </Text>
              <Text
                style={{
                  color: colors.gray.primary,
                  ...theme.fontConfig.regular,
                }}
              >
                Find a product you'd like to add. This will be added at the
                bottom of the list.
              </Text>
            </View>
            <img
              src={SVGS.HoverActive}
              onClick={() => closeDrawer()}
              style={{ cursor: 'pointer', width: 25 }}
            />
          </View>
          <View
            style={{
              borderColor: theme.table.highlight,
              borderWidth: 2,
              borderStyle: 'solid',
              borderRadius: 6,
              marginTop: 15,
              flex: 1,
            }}
          >
            <View
              style={{
                paddingVertical: 8,
                paddingHorizontal: 12,
              }}
            >
              <CustomHeader
                left={['heading']}
                right={['search', 'filter', 'break', 'pagination']}
                heading={{ text: 'Products' }}
                pagination={{
                  startRecord: productsResponse?.data?.startRecord ?? 0,
                  endRecord: productsResponse?.data?.endRecord ?? 0,
                  totalRecords: productsResponse?.data?.total ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage:
                    productsResponse?.data?.total && pageSize
                      ? Math.ceil(productsResponse?.data?.total / pageSize) ?? 0
                      : 0,
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
              />
            </View>
            {productsResponse?.isLoading ? (
              <TableSkeleton columnCount={5} />
            ) : (
              <ProductsList
                data={productsData}
                onOpenDrawer={() => {}}
                selectedIds={[]}
                setSelectedIds={(ids) => {}}
                selectedRows={[]}
                setSelectedRows={(row) => {}}
                setSortBy={(value) => {}}
                sortDirection={''}
                setSortDirection={(value) => {}}
                orderData={editableData}
                setOrderData={updateEditableData}
                //@ts-ignore
                columnConfig={columnConfig}
              />
            )}
          </View>
        </View>
      </Drawer>
    </Modal>
  );
};
