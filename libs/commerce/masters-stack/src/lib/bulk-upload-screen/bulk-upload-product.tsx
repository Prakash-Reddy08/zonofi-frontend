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
  ErrorVariants,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useNavigate } from 'react-router-dom';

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
  const [sortBy, setSortBy] = useState('');

  const [pageNo, setPageNo] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);

  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [editableData, setEditableData] = useState<ProductUpload[]>([]);

  const searchText = useAppSelector(getSearchKey);
  const [sortDirection, setSortDirection] = useState('ASC');

  const [bulkUploadAPI, bulkUploadAPIResponse] = useBulkUploadMutation();

  const workspaceDetails = useAppSelector(getWorkspace);

  const uploadProducts = () => {
    const records: CreateProductRequest[] = editableData?.map((item) => {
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

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    () => {}
  );

  const getRowCellDataMap = (data: ProductUpload[]) => {
    return data?.map((item) => {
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
    </>
  );
};
