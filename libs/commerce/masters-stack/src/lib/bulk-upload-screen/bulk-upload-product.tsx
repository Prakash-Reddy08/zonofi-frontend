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
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getWorkspace,
  showToast,
  useAppSelector,
  useBulkUploadMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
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
  expiryBeforeAfterOptions,
  periodOptions,
  taxOptions,
  uomOptions,
  qtyMultiplierOptions,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { ProductAddDrawer } from '../product-add-drawer/product-add-drawer';
import { isArray } from 'lodash';
import moment from 'moment';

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
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [selectedProductToEdit, setSelectedProductToEdit] = useState<any>();
  const [selectedProductToEditIndex, setSelectedProductToEditIndex] =
    useState<number>();
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    {
      code: string;
      name: string;
    }[]
  >([]);

  const searchText = useAppSelector(getSearchKey);

  const [bulkUploadAPI, bulkUploadAPIResponse] = useBulkUploadMutation();

  const workspaceDetails = useAppSelector(getWorkspace);

  const [divisionDropdownOptions, setDivisionDropdownOptions] = useState<
    { divisionCode: string; name: string }[]
  >([]);

  const uploadProducts = () => {
    const records: CreateProductRequest[] = editableData?.map((item: any) => {
      let divisionCFACodes: any[] = [];

      if (!isArray(item?.cfa)) {
        if (item?.cfa?.length) {
          item?.cfa?.split(',')?.forEach((cfaCode: any) => {
            divisionCFACodes?.push({
              cfaCode: cfaCode,
              divisionCode: item?.divisionCode?.[0]?.divisionCode,
            });
          });
        } else {
          divisionCFACodes?.push({
            divisionCode: item?.divisionCode?.[0]?.divisionCode,
          });
        }
      } else {
        if (item?.cfa?.length) {
          divisionCFACodes = item?.cfa?.map((i: any) => {
            return {
              cfaCode: i?.fulfillmentLocationCode,
              divisionCode: item?.divisionCode?.[0]?.divisionCode,
            };
          });
        } else {
          divisionCFACodes?.push({
            divisionCode: item?.divisionCode?.[0]?.divisionCode,
          });
        }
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
            listPrice: Number(item?.buyerPrice) * 100,
            sales: Number(item?.sales),
            minRemShelfLife: Number(item?.shelfLife),
            expiryDate: moment(item?.expiryDate).isValid()
              ? moment(item?.expiryDate).format('YYYY-MM-DD')
              : '',
            manufacturingDate: moment(item?.manufacturingDate).isValid()
              ? moment(item?.manufacturingDate).format('YYYY-MM-DD')
              : '',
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

  const handleEdit = (data: ProductUpload) => {
    const newData = editableData?.map((i: any, index: any) => {
      if (index === selectedProductToEditIndex) {
        return data;
      } else {
        return i;
      }
    });
    parseData(newData);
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

  useEffect(() => {
    divisionsAPI({
      workspaceId: selectedPrincipal?.sellerId,
    });
    listHeadDivisionAPI(selectedPrincipal.sellerId);
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: '',
    });
  }, []);

  useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionList = divisionsAPIResponse?.data?.divisions?.map(
        (division) => {
          return { divisionCode: division?.code, name: division?.name };
        }
      );
      setDivisionDropdownOptions(divisionList);
    }
  }, [divisionsAPIResponse]);

  useEffect(() => {
    if (listHeadDivisionAPIResponse?.isSuccess) {
      const headDivisionList = listHeadDivisionAPIResponse?.data?.map(
        (headDivision) => {
          return {
            code: headDivision?.code,
            name: headDivision?.name,
          };
        }
      );
      setHeadDivisionOptions((prevState) => {
        return headDivisionList;
      });
    }
  }, [listHeadDivisionAPIResponse]);

  const parseData = async (data: ProductUpload[]) => {
    const temp = data?.map((item: any) => {
      const reformedItem = item;
      const divisions = isArray(reformedItem?.divisionCode)
        ? reformedItem?.divisionCode
        : divisionDropdownOptions?.filter(
            (i: any) =>
              reformedItem?.divisionCode?.toString()?.toLowerCase()?.trim() ===
              i?.divisionCode?.trim()?.toLowerCase()
          );
      const headDivisions = isArray(reformedItem?.headDivisionCode)
        ? reformedItem?.headDivisionCode
        : headDivisionOptions?.filter(
            (i: any) =>
              reformedItem?.headDivisionCode
                ?.toString()
                ?.toLowerCase()
                ?.trim() === i?.code?.trim()?.toLowerCase()
          );
      const expiryBeforeAfter = expiryBeforeAfterOptions?.filter(
        (i: any) =>
          reformedItem?.expiryBeforeAfter?.toString()?.toLowerCase()?.trim() ===
          i?.label?.trim()?.toLowerCase()
      )[0];
      const baseUnitOfMeasurement = uomOptions?.filter(
        (i: any) =>
          reformedItem?.baseUnitOfMeasurement
            ?.toString()
            ?.toLowerCase()
            ?.trim() === i?.label?.trim()?.toLowerCase()
      )[0];
      const quantityMultiplier = qtyMultiplierOptions()?.filter(
        (i: any) =>
          reformedItem?.quantityMultiplier
            ?.toString()
            ?.toLowerCase()
            ?.trim() === i?.label?.trim()?.toLowerCase()
      )[0];
      const taxCategory = taxOptions?.filter(
        (i: any) =>
          reformedItem?.taxCategory?.toLowerCase()?.trim() ===
          i?.label?.trim()?.toLowerCase()
      )[0];
      const expiryPeriod = periodOptions?.filter(
        (i: any) =>
          reformedItem?.expiryPeriod?.toLowerCase()?.trim() ===
          i?.label?.split(' ')?.[0]?.trim()?.toLowerCase()
      )[0];
      const cfas = isArray(reformedItem?.cfa)
        ? reformedItem?.cfa
        : cfaSearchAPIResponse?.currentData?.cfas?.filter((cfa) => {
            return reformedItem?.cfa
              ?.toLowerCase()
              ?.split(',')
              ?.includes(cfa?.fulfillmentLocationCode?.toLowerCase());
          });
      if (
        divisions ||
        cfas ||
        expiryPeriod ||
        taxCategory ||
        quantityMultiplier ||
        baseUnitOfMeasurement ||
        expiryBeforeAfter ||
        headDivisions
      ) {
        return {
          ...reformedItem,
          expiryBeforeAfter: expiryBeforeAfter?.label,
          baseUnitOfMeasurement: baseUnitOfMeasurement?.label,
          quantityMultiplier: quantityMultiplier?.label,
          taxCategory: taxCategory?.label,
          expiryPeriod: expiryPeriod?.label,
          cfa: isArray(cfas) ? cfas : [],
          divisionCode: [
            { ...divisions?.[0], headDivision: { ...headDivisions?.[0] } },
          ],
          country: 'IN',
        };
      }

      return {
        ...reformedItem,
        divisionCode: [],
        expiryBeforeAfter: '',
        baseUnitOfMeasurement: '',
        quantityMultiplier: '',
        taxCategory: '',
        expiryPeriod: '',
        cfa: [],
        country: 'IN',
      };
    });
    setEditableData(temp);
  };

  useEffect(() => {
    parseData(convertedData);
  }, [
    convertedData,
    divisionDropdownOptions,
    headDivisionOptions,
    cfaSearchAPIResponse,
  ]);

  const getRowCellDataMap = (data: ProductUpload[]) => {
    return data?.map((item, index) => {
      return {
        productName: item?.productName,
        description: item?.description,
        skuCode: item?.skuCode,
        upcCode: item?.upcCode,
        hsnCode: item?.hsnCode,
        headDivisionCode: isArray(item?.divisionCode)
          ? item?.divisionCode?.[0]?.headDivision?.code
          : item?.headDivisionCode,
        divisionCode: isArray(item?.divisionCode)
          ? item?.divisionCode?.[0]?.divisionCode
          : item?.divisionCode,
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
        cfa: isArray(item?.cfa)
          ? item?.cfa
              ?.map((i: any) => i?.fulfillmentLocationCode || i?.cfaCode)
              ?.join(',')
          : item?.cfa,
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
                console.log('item', item);
                setSelectedProductToEdit([
                  {
                    parentSku: '',
                    enabled: true,
                    id: 0,
                    productVariants: [
                      {
                        facets: [],
                        taxCategory: {
                          name: item?.taxCategory,
                        },
                        price: item?.buyerPrice,
                        MRP: item?.mrp,
                        PTR: item?.sellerPrice,
                        sku: item?.skuCode,
                        sortOrder: item?.sortOrder,
                        name: item?.productName,
                        shortName: '',
                        shortDescription: item?.description,
                        hsnCode: item?.hsnCode,
                        upcCode: item?.upcCode,
                        baseUom: item?.baseUnitOfMeasurement,
                        quantity: item?.quantity,
                        cfaInventory: item?.cfaInventory,
                        inventoryDays: item?.inventoryDays,
                        warrentyInformation: item?.warrantyInformation,
                        condition: item?.conditions,
                        packSize: item?.packSize,
                        manufacturingDate: item?.manufacturingDate,
                        expiryDate: item?.expiryDate,
                        bestBeforeOrAfter: item?.expiryBeforeAfter,
                        bestAfter: item?.expiryPeriod,
                        minOrderQty: item?.minOrderQuantity,
                        maxOrderQty: item?.maxOrderQuantity,
                        minRemShelfLife: item?.shelfLife,
                        qtyMultiplier: item?.quantityMultiplier,
                        grossWeight: item?.grossWeight,
                        netWeight: item?.netWeight,
                        volume: item?.volume,
                        division: item?.divisionCode,
                        cfas: item?.cfa,
                        stock: item?.currentStock,
                        sales: item?.sales,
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
        handleEdit={handleEdit}
        isBulkEdit={true}
      />
    </>
  );
};
