import { SVGS } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  CreateProductRequest,
  ProductUpload,
  dispatch,
  getConfigByTableKey,
  getSearchKey,
  getWorkspace,
  showToast,
  useAppSelector,
  useBulkUploadMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  ErrorVariants,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { ProductAddDrawer } from '../product-add-drawer/product-add-drawer';

interface BulkUploadProductProps {
  convertedData: any;
  fileName: string;
}

export const BulkUploadProduct: React.FC<BulkUploadProductProps> = ({
  convertedData,
  fileName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });
  const [sortBy, setSortBy] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [editableData, setEditableData] = useState<ProductUpload[]>([]);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [selectedProductToEdit, setSelectedProductToEdit] = useState<any>();
  const [selectedProductToEditIndex, setSelectedProductToEditIndex] =
    useState<number>();

  const searchText = useAppSelector(getSearchKey);

  const [bulkUploadAPI, bulkUploadAPIResponse] = useBulkUploadMutation();

  const workspaceDetails = useAppSelector(getWorkspace);

  const uploadProducts = () => {
    const records: CreateProductRequest[] = editableData?.map((item) => {
      let divisionCFACodes: any[] = [];
      if (item?.cfaCodes?.length) {
        item?.cfaCodes?.split(',')?.forEach((cfaCode) => {
          divisionCFACodes?.push({
            cfaCode: cfaCode,
            divisionCode: item?.divisionCode,
          });
        });
      } else {
        divisionCFACodes?.push({
          divisionCode: item?.divisionCode,
        });
      }
      return {
        parentSku: item?.skuCode,
        name: item?.productName,
        productVariants: [
          {
            name: item?.productName,
            sku: item?.skuCode,
            sortOrder: Number(item?.sortOrder),
            shortName: item?.productName,
            shortDescription: item?.description,
            taxCategoryCode: item?.taxCategory,
            hsnCode: item?.hsnCode,
            baseUom: item?.baseUnitOfMeasurement,
            packSize: Number(item?.packSize),
            minOrderQty: Number(item?.minOrderQuantity),
            maxOrderQty: Number(item?.maxOrderQuantity),
            qtyMultiplier: Number(item?.quantityMultiplier),
            grossWeight: Number(item?.grossWeight),
            netWeight: Number(item?.netWeight),
            volume: Number(item?.volume),
            warrentyInformation: item?.warrantyInformation,
            condition: item?.conditions,
            facets: [],
            MRP: Number(item?.mrp) * 100,
            PTR: Number(item?.sellerPrice) * 100,
            price: Number(item?.buyerPrice) * 100,
            upcCode: item?.upcCode,
            stock: Number(item?.currentStock),
            ZINS: false,
            listPrice: 0,
            sales: Number(item?.sales),
            minRemShelfLife: Number(item?.shelfLife),

            expiryDate: item?.expiryDate,
            manufacturingDate: item?.manufacturingDate,
            bestBeforeOrAfter: item?.expiryBeforeAfter,
            bestAfter: item?.expiryPeriod,
            ean: '',
            erpId: '',
            erpUOM: '',
            erpPriceUOM: '',
            quantity: Number(item?.quantity) || 0,
          },
        ],
        customFields: {},
        productAttributes: [
          {
            baseUom: item?.baseUnitOfMeasurement ?? '0',
            packSize: Number(item?.packSize),
          },
        ],
        divisionCFACodes: divisionCFACodes,
      };
    });

    bulkUploadAPI({
      entity: 'PRODUCT_MASTER',
      records: records,
      companyCode: workspaceDetails?.code,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.id,
    });
  };

  const columnConfig = useAppSelector(getConfigByTableKey('bulkProductUpload'));

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleDelete = (selectedItemIndex: number) => {
    const newData = editableData?.filter(
      (product: ProductUpload, index: number) => index !== selectedItemIndex
    );
    setEditableData(newData);
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    () => {}
  );

  const getRowCellDataMap = (data: ProductUpload[]) => {
    return data?.map((item, index) => {
      return {
        productName: item?.productName,
        description: item?.description,
        skuCode: item?.skuCode,
        upcCode: item?.upcCode,
        hsnCode: item?.hsnCode,
        headDivisionCode: item?.headDivisionCode,
        divisionCode: item?.divisionCode,
        manufacturingDate: item?.manufacturingDate,
        expiryDate: item?.expiryDate,
        expiryBeforeAfter: item?.expiryBeforeAfter,
        expiryPeriod: item?.expiryPeriod,
        buyerPrice: item?.buyerPrice,
        sellerPrice: item?.sellerPrice,
        mrp: item?.mrp,
        taxCategory: item?.taxCategory,
        minOrderQuantity: item?.minOrderQuantity,
        maxOrderQuantity: item?.maxOrderQuantity,
        baseUnitOfMeasurement: item?.baseUnitOfMeasurement,
        quantity: item?.quantity,
        packSize: item?.packSize,
        quantityMultiplier: item?.quantityMultiplier,

        currentStock: item?.currentStock,
        cfaInventory: item?.cfaInventory,
        sales: item?.sales,
        inventoryDays: item?.inventoryDays,
        sortOrder: item?.sortOrder,
        shelfLife: item?.shelfLife,
        conditions: item?.conditions,
        warrantyInformation: item?.warrantyInformation,
        grossWeight: item?.grossWeight,
        netWeight: item?.netWeight,
        volume: item?.volume,
        cfaCodes: item?.cfaCodes,
        action: (
          <View style={{ display: 'flex', flexDirection: 'row' }}>
            <TouchableOpacity
              style={[
                {
                  display: 'flex',
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                  alignItems: 'center',
                  backgroundColor: 'inherit',
                },
              ]}
              onPress={() => {
                setIsOpenDrawer({ open: true, type: 'edit' });
                setSelectedProductToEditIndex(index);
                setSelectedProductToEdit([
                  {
                    parentSku: '',
                    enabled: true,
                    id: 0,
                    productVariants: [
                      {
                        facets: [],
                        taxCategory: {
                          name: editableData[index]?.taxCategory,
                        },
                        price: editableData[index]?.buyerPrice,
                        MRP: editableData[index]?.mrp,
                        PTR: editableData[index]?.sellerPrice,
                        sku: editableData[index]?.skuCode,
                        sortOrder: editableData[index]?.sortOrder,
                        name: editableData[index]?.productName,
                        shortName: '',
                        shortDescription: editableData[index]?.description,
                        hsnCode: editableData[index]?.hsnCode,
                        upcCode: editableData[index]?.upcCode,
                        baseUom: editableData[index]?.baseUnitOfMeasurement,
                        quantity: editableData[index]?.quantity,
                        warrentyInformation:
                          editableData[index]?.warrantyInformation,
                        condition: editableData[index]?.conditions,
                        packSize: editableData[index]?.packSize,
                        manufacturingDate:
                          editableData[index]?.manufacturingDate,
                        expiryDate: editableData[index]?.expiryDate,
                        bestBeforeOrAfter:
                          editableData[index]?.expiryBeforeAfter,
                        bestAfter: editableData[index]?.expiryPeriod,
                        minOrderQty: editableData[index]?.minOrderQuantity,
                        maxOrderQty: editableData[index]?.maxOrderQuantity,
                        minRemShelfLife: editableData[index]?.shelfLife,
                        qtyMultiplier: editableData[index]?.quantityMultiplier,
                        grossWeight: editableData[index]?.grossWeight,
                        netWeight: editableData[index]?.netWeight,
                        volume: editableData[index]?.volume,
                        division: [
                          {
                            divisionCode: editableData[index]?.divisionCode,
                          },
                        ],
                        cfas: [],
                        stock: editableData[index]?.currentStock,
                        sales: editableData[index]?.sales,
                      },
                    ],
                  },
                ]);
              }}
            >
              <CustomSvg
                svg={SVGS.CreateIcon}
                colors={{
                  fill: theme.secondary,
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: theme.secondary,
                    ...theme.fontConfig.regular,
                  },
                ]}
              >
                Edit
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                {
                  display: 'flex',
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                  alignItems: 'center',
                  backgroundColor: 'inherit',
                },
              ]}
              onPress={() => handleDelete(index)}
            >
              <Icon
                type={'antdesign'}
                name={'delete'}
                size={18}
                style={{
                  color: '#C93532',
                  marginTop: 2,
                  marginLeft: 3,
                  fontWeight: 'bold',
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: '#C93532',
                    marginTop: 3,
                  },
                ]}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        ),
      };
    });
  };

  useEffect(() => {
    setEditableData(convertedData);
  }, [editableData]);

  useEffect(() => {
    if (bulkUploadAPIResponse?.isSuccess && bulkUploadAPIResponse?.data) {
      console.log('bulkUploadAPIResponse: ', bulkUploadAPIResponse);

      dispatch(
        showToast({
          message: 'Bulk Products Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setTimeout(() => {
        navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
      }, 1500);
    }
  }, [bulkUploadAPIResponse]);

  console.log('convertedData: ', convertedData);

  return (
    <>
      <View
        style={{
          paddingVertical: 5,
          paddingHorizontal: 12,
          backgroundColor: '#FFFFFF',
        }}
      >
        <CustomHeader
          left={['heading', 'other']}
          right={['search', 'filter', 'break', 'pagination']}
          heading={{
            text: `Imported ${editableData?.length} Product(s)`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(editableData ?? []) ?? []}
        wrapperClassName="fixActionColumn"
      />
      <View style={{ marginTop: 15, alignSelf: 'flex-end' }}>
        <Button
          variant={'gradient'}
          text={`Upload ${editableData?.length} Product(s)`}
          onPress={uploadProducts}
          disabled={editableData?.length === 0}
          outerStyle={{ width: 150 }}
          gradientColors={
            editableData?.length === 0
              ? [colors.grey.color, colors.grey.color]
              : Object?.values(theme.gradientButton)
          }
          plainColor={theme.disabledButton.background}
          textStyle={[
            theme.fontConfig.bold,
            {
              textAlign: 'center',
              color: colors.white.color,
            },
          ]}
        />
      </View>
      <ProductAddDrawer
        isOpenDrawer={isOpenDrawer}
        getProducts={() => {}}
        productDetailsResponse={selectedProductToEdit}
        productDetailsDivisionSummary={undefined}
        productDetailsResponseIsLoading={false}
        setIsOpenDrawer={setIsOpenDrawer}
      />
    </>
  );
};
