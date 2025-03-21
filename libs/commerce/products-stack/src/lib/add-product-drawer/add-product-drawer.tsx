import React, { useContext, useEffect, useState } from 'react';
import { CustomFooter, SVGS } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  EditLineData,
  ProductVariants,
  Products,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  updateSearchKey,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import {
  LinearGradientCard,
  LoadingSpinner,
  TableSkeleton,
  ThemeContext,
  colors,
  highlight,
} from '@zonofi/shared';
import _ from 'lodash';
import Drawer from 'react-modern-drawer';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useSearchParams } from 'react-router-dom';
import ProductSearchCard from '../product-search-card/product-search-card';
import ProductsList from '../products-list/products-list';

interface AddProductDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  editableData: EditLineData[];
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string,
    addMultipleLines?: EditLineData[],
    fromAddProduct?: boolean
  ) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
  poCustomerId?: string;
  addingProductToOrder?: boolean;
}

export const AddProductDrawer: React.FC<AddProductDrawerProps> = ({
  open,
  closeDrawer,
  editableData,
  updateEditableData,
  setSelectedId,
  setIsOpen,
  poCustomerId,
  addingProductToOrder,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();
  const columnConfig = useAppSelector(
    getConfigByTableKey('cfaAddProductToOrder')
  );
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

  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [skuCode, setSkuCode] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [activeResponse, setActiveResponse] = useState<Products>();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [selectedRows, setSelectedRows] = useState<any>([]);
  const [footer, setFooter] = useState(false);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onAddMultipleProducts = () => {
    if (selectedRows?.length !== 0) {
      let newLines: EditLineData[] = [];
      selectedRows?.map((row: ProductVariants) => {
        let disc = 0;
        if (row?.promotions) {
          disc = row?.promotions[0]?.discount
            ? Number(row?.promotions[0]?.discount)
            : 0;
        }
        newLines.push({
          skuCode: row?.sku,
          productTitle: {
            text: row?.name,
            promotionId: row?.promotions ? Number(row?.promotions[0]) : 0,
          },
          pts: row?.price / 100 - disc,
          uploadedQty: 0,
          orderedAmt:
            (row?.price / 100 - disc) *
            (row?.minOrderQty ?? row?.promotions?.[0]?.minQtyASC),
          id: '',
          productVariantId: row?.productVariantId,
          newQty: row?.minOrderQty ?? row?.promotions?.[0]?.minQtyASC,
          isEdited: true,
          multiMapping: '-',
          divisionId: row?.division && row?.division[0]?.divisionId,
          divisionName: (row?.division && row?.division[0]?.name) || '',
          minOrderQty: row?.minOrderQty || row?.promotions?.[0]?.minQtyASC || 1,
        });
      });
      updateEditableData(
        'addMultipleLines',
        0,
        {
          skuCode: '',
          productTitle: {
            promotionId: '',
            text: '',
          },
          pts: 0,
          uploadedQty: 0,
          orderedAmt: 0,
          productVariantId: 0,
          id: '',
          isEdited: true,
          multiMapping: '-',
          divisionId: '',
          divisionName: '',
          minOrderQty: 1,
        },
        '',
        newLines
      );

      setSelectedIds([]);
      setSelectedRows([]);
    }
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <ProductSearchCard
        name={highlight(item?.productVariants[0]?.name, searchKey)}
        sku={highlight(item?.productVariants[0]?.sku, searchKey)}
        item={item?.productVariants[0]}
        pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(2)}
        moq={item?.productVariants[0]?.minOrderQty}
        currentStock={item?.productVariants[0]?.stock}
        collections={[
          ...(item?.productVariants[0]?.promotions ?? []),
          ...(item?.productVariants[0]?.collections ?? []),
        ]}
        setSelectedId={setSelectedId}
        selectedId={item?.productVariants[0]?.id}
        setIsOpen={setIsOpen}
        data={item?.productVariants[0]}
        // add to order related props
        isShowAddToOrder={true}
        orderData={editableData}
        setOrderData={updateEditableData}
        enableDivider={true}
      />
    );
  };

  useEffect(() => {
    if ((customerId || poCustomerId) && open) {
      if (loggedInUserType === 'principal') {
        fetchProducts({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageSize,
            customerId: customerId || poCustomerId,
          },
          body: {
            skuCode: skuCode,
            sortDirection: sortDirection,
            sortBy: sortBy,
            customerId: customerId || poCustomerId,
          },
        });
      } else {
        fetchProducts({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageNo: pageNo,
            pageSize: pageSize,
            customerId: customerId || poCustomerId,
          },
          body: {
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
            skuCode: skuCode,
            sortDirection: sortDirection,
            sortBy: sortBy,
            customerId: customerId || poCustomerId,
          },
        });
      }
    }
  }, [
    customerId,
    poCustomerId,
    open,
    selectedPrincipal.sellerId,
    pageNo,
    Object.keys(appliedFilters)?.length && appliedFilters,
    pageSize,
    skuCode,
    sortBy,
    sortDirection,
  ]);

  useEffect(() => {
    if (searchKey?.length && (customerId || poCustomerId)) {
      if (loggedInUserType === 'principal') {
        productSearch({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageSize: pageSize,
            customerId: customerId || poCustomerId,
          },
          body: {
            searchKey: searchKey,
            customerId: customerId || poCustomerId,
          },
        });
      } else {
        productSearch({
          workspaceId: selectedPrincipal?.sellerId,
          params: {
            pageSize: pageSize,
            customerId: customerId || poCustomerId,
          },
          body: {
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
            includeCollections: true,
            searchKey: searchKey,
            customerId: customerId || poCustomerId,
          },
        });
      }
    }
  }, [searchKey]);

  useEffect(() => {
    setSelectedIds([]);
    setSelectedRows([]);
  }, [pageNo]);

  useEffect(() => {
    selectedIds.length > 0 ? setFooter(true) : setFooter(false);
  }, [selectedIds]);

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
        const productInOrder = editableData.find(
          (x: EditLineData) =>
            x?.productVariantId === (object?.id || object?.productVariantId)
        )
          ? true
          : false;
        return {
          ...object,
          id: object.id,
          productInCart: 0,
          productInOrder,
        };
      });
      setProductsData(data);
      setActiveResponse(productsResponse?.data);
    }
  }, [productsResponse, editableData]);

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '70%',
          zIndex: 9999,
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
                right={['search', 'pagination']}
                // right={['search', 'filter', 'break', 'pagination']}
                heading={{ text: 'Products' }}
                pagination={{
                  startRecord: activeResponse?.startRecord ?? 0,
                  endRecord: activeResponse?.endRecord ?? 0,
                  totalRecords: activeResponse?.total ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage:
                    activeResponse?.total && pageSize
                      ? Math.ceil(activeResponse?.total / pageSize) ?? 0
                      : 0,
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
                search={{
                  renderSearchCard: renderSearchCard,
                  searchData: productSearchResponse?.data?.products,
                  handleKeyEnter: () => {},
                  showSearchCard: true,
                  isLoading: productSearchResponse?.isLoading,
                  onCancelSearch: () => dispatch(updateSearchKey('')),
                  placeholderText: 'Search by Product Name, SKU Code',
                  searchActiveScreen: 'addProductDrawer',
                }}
                filter={{
                  stringInputItemOptions: [
                    StringInputItemOptions.skuCode,
                    // StringInputItemOptions.composition,
                  ],
                  listInputItemOptions: [
                    ListInputItemOptions.activeStatus,
                    ListInputItemOptions.divisions,
                    // ListInputItemOptions.collections,
                    // ListInputItemOptions.cfaInventory,
                    // ListInputItemOptions.stockLevel,
                    ListInputItemOptions.cfa,
                    ListInputItemOptions.schemeType,
                  ],
                  sales: true,
                }}
              />
              <AppliedSmartFilterView />
            </View>
            <LinearGradientCard
              cardStyle={{
                borderRadius: 4,
                zIndex: -1,
                flex: 1,
                maxHeight: selectedIds?.length > 0 ? '80%' : '100%',
              }}
            >
              {productsResponse?.isLoading ? (
                <TableSkeleton columnCount={5} />
              ) : (
                <ProductsList
                  data={productsData}
                  onOpenDrawer={(id: number) => {
                    setIsOpen(true);
                    setSelectedId(id);
                  }}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                  selectedRows={selectedRows}
                  setSelectedRows={setSelectedRows}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  orderData={editableData}
                  setOrderData={updateEditableData}
                  columnConfig={columnConfig}
                  editOrder={true}
                  addingProductToOrder={addingProductToOrder}
                />
              )}
            </LinearGradientCard>
          </View>
        </View>

        {footer && (
          <CustomFooter
            left={
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedIds.length} Products Selected`}</Text>
            }
            right={
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Pressable
                  style={{ marginRight: 10 }}
                  onPress={() => {
                    setSelectedIds([]);
                    setSelectedRows([]);
                  }}
                >
                  <Text
                    style={{
                      color: colors.steelBlue.color,
                      fontSize: 16,
                      ...theme.fontConfig.bold,
                    }}
                  >
                    Cancel
                  </Text>
                </Pressable>
                <TouchableOpacity
                  style={{
                    backgroundColor: colors.steelBlue.color,
                    flexDirection: 'row',
                    alignItems: 'center',
                    borderRadius: 4,
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    minWidth: 160,
                    justifyContent: 'center',
                  }}
                  disabled={false}
                  onPress={() => onAddMultipleProducts()}
                >
                  {false ? (
                    <LoadingSpinner size={'small'} color={colors.white.color} />
                  ) : (
                    <>
                      <Text
                        style={{
                          ...theme.fontConfig.bold,
                          fontSize: 16,
                          color: false
                            ? theme.disabledButton.text
                            : colors.white.color,
                        }}
                      >
                        Attach to Order
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            }
          />
        )}
      </Drawer>
    </Modal>
  );
};
