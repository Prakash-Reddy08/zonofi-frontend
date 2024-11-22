import { SVGS, EmptyView } from '@zonofi/commerce-design-system';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  CreateProductRequest,
  ProductUpload,
  addListInputItems,
  dispatch,
  getAppliedFilters,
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
  getSelectedFilterIds,
  ListInputItemOptions,
  StringInputItemOptions,
  isOpenDrawerProps,
  ErrorVariants,
  getPaginationKey,
  mapDataToInputItems,
  Location,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  ThemeContext,
  colors,
  expiryBeforeAfterOptions,
  periodOptions,
  taxOptions,
  uomOptions,
  qtyMultiplierOptions,
  TableSkeleton,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { ProductAddDrawer } from '@zonofi/commerce-products-stack';
import { isArray, isObject, isString, isUndefined } from 'lodash';
import dayjs from 'dayjs';

interface BulkUploadProductProps {
  fileData: ProductUpload[];
  fileName: string;
}

export const BulkUploadProduct: React.FC<BulkUploadProductProps> = ({
  fileData,
  fileName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [postBulkProducts, bulkProductsResponse] = useBulkUploadMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const searchText = useAppSelector(getSearchKey) ?? '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const workspaceDetails = useAppSelector(getWorkspace);
  const getSelectedIds = (key: any) =>
    getSelectedFilterIds(appliedFilters, key);
  const columnConfig = useAppSelector(getConfigByTableKey('bulkProductUpload'));

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const [sortBy, setSortBy] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const [pageSize, setPageSize] = useState(pagination || 0);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(fileData?.length);
  const [convertedData, setConvertedData] = useState<ProductUpload[]>([]);
  const [editableData, setEditableData] = useState<ProductUpload[]>([]);
  const [editedRecords, setEditedRecords] = useState<ProductUpload[]>([]);
  const [selectedProductToEdit, setSelectedProductToEdit] = useState<any>();
  const [selectedProductToEditIndex, setSelectedProductToEditIndex] =
    useState<number>();
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    {
      code: string;
      name: string;
    }[]
  >([]);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [divisionDropdownOptions, setDivisionDropdownOptions] = useState<
    { divisionCode: string; name: string; isActive: boolean }[]
  >([]);

  const uploadProducts = () => {
    parseData(convertedData)?.then((res) => {
      const records: CreateProductRequest[] = res?.map((item: any) => {
        let divisionCFACodes: any[] = [];

        if (!isArray(item?.cfa)) {
          if (item?.cfa?.length) {
            item?.cfa?.split(',')?.forEach((cfaCode: any) => {
              divisionCFACodes?.push({
                cfaCode: cfaCode,
                divisionCode: item?.divisionCode?.[0]?.divisionCode,
                isActive: item?.divisionCode?.[0]?.isActive,
              });
            });
          } else {
            divisionCFACodes?.push({
              divisionCode: item?.divisionCode?.[0]?.divisionCode,
              isActive: item?.divisionCode?.[0]?.isActive,
            });
          }
        } else {
          divisionCFACodes = item?.cfa?.map((i: any, index: number) => {
            let cfaMoq = null;
            if (isArray(item?.minOrderQuantity)) {
              cfaMoq = item?.minOrderQuantity?.[index] || 1;
            } else {
              cfaMoq = item?.minOrderQuantity;
            }
            return {
              cfaCode: i?.fulfillmentLocationCode,
              divisionCode: item?.divisionCode?.[0]?.divisionCode,
              isActive: item?.divisionCode?.[0]?.isActive,
              ...(cfaMoq ? { minOrderQty: cfaMoq } : {}),
            };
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
              enabled: true,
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
              expiryDate: item?.expiryDate
                ? dayjs(item?.expiryDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
                : '',
              manufacturingDate: item?.manufacturingDate
                ? dayjs(item?.manufacturingDate, 'DD/MM/YYYY').format(
                    'YYYY-MM-DD'
                  )
                : '',
              bestBeforeOrAfter: item?.expiryBeforeAfter,
              bestAfter: item?.expiryPeriod,
              ean: '',
              erpId: '',
              erpUOM: '',
              erpPriceUOM: '',
              quantity: Number(item?.quantity) || 0,
              assets: item?.productImages?.map((i: any, index: number) => {
                let filename = '';
                let extension = '';
                try {
                  filename = i?.split('products/')?.[1] || item?.productName;
                  extension =
                    filename?.split('.')?.[filename?.split('.')?.length - 1];
                  return {
                    fileName: filename?.replace(/\+/g, ' '),
                    mimeType: `image/${extension}`,
                    sequence: 1,
                    type: 'IMAGE',
                    subType: index === 0 ? 'featured' : 'gallery',
                    isArchived: 0,
                    isNewAsset: 1,
                  };
                } catch (error) {
                  console.warn(`Invalid image URL: `, error);
                  return {};
                }
              }),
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
      postBulkProducts({
        entity: 'PRODUCT_MASTER',
        records: records?.length > 0 ? records : [],
        companyCode: workspaceDetails?.code,
        fileName: fileName ?? '',
        workspaceId: workspaceDetails?.id,
      });
    });
  };

  const handleEdit = (data: ProductUpload) => {
    const ModifiedData = convertedData?.map((i: any) => {
      const obj = editedRecords?.find((obj) => obj.id === i.id);
      return obj ? obj : i;
    });

    const newData = ModifiedData?.map((i: any) => {
      if (i?.id === selectedProductToEditIndex) {
        return data;
      } else {
        return i;
      }
    });

    const index = editedRecords.findIndex((obj) => obj.id === data.id);
    const arr = [...editedRecords];
    if (index !== -1) {
      arr[index] = data;
    } else {
      arr.push(data);
    }
    setEditedRecords(arr);
    setConvertedData(newData);
  };

  const handleDelete = (selectedItemId: number) => {
    const newData = convertedData?.filter(
      (product: ProductUpload, index: number) => product?.id !== selectedItemId
    );
    setConvertedData(newData);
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
    console.log('fileData: ', fileData);
    setConvertedData(fileData);
    setTotalRecords(fileData?.length);
  }, [fileData]);

  useEffect(() => {
    setTotalRecords(convertedData?.length);
  }, [convertedData]);

  useEffect(() => {
    let filteredData = [...convertedData];

    if (skuCode) {
      filteredData = filteredData?.filter((data) =>
        data?.skuCode?.toLowerCase()?.includes(skuCode?.toLowerCase())
      );
    }

    const divisionsFilter = getSelectedIds(ListInputItemOptions.divisions);
    const cfaFilter = getSelectedIds(ListInputItemOptions.cfa);

    if (divisionsFilter?.length > 0 || cfaFilter?.length > 0) {
      const filteredDivs = divisionsAPIResponse?.data?.divisions
        ?.filter((i) => {
          return divisionsFilter?.includes(i?.id);
        })
        ?.map((i) => {
          return i?.code?.toLowerCase();
        });

      const filteredCfas = cfaSearchAPIResponse?.currentData?.cfas
        ?.filter((i) => {
          return cfaFilter?.includes(i?.id);
        })
        ?.map((i) => {
          return i?.fulfillmentLocationCode?.toLowerCase();
        });

      if (filteredDivs?.length !== 0) {
        filteredData = filteredData?.filter((i: any) =>
          isArray(i?.divisionCode)
            ? filteredDivs?.includes(
                i?.divisionCode[0]?.divisionCode?.toLowerCase()
              )
            : filteredDivs?.includes(i?.divisionCode?.toLowerCase())
        );
      }

      if (filteredCfas?.length !== 0) {
        filteredData = filteredData?.filter((i: any) =>
          isArray(i?.cfa)
            ? i?.cfa
                ?.map((i: any) => i?.cfaCode || i?.fulfillmentLocationCode)
                ?.some((item: any) =>
                  filteredCfas?.includes(item?.toLowerCase())
                )
            : i?.cfa
                ?.toLowerCase()
                ?.split(',')
                ?.some((item: any) => filteredCfas?.includes(item))
        );
      }
    }

    if (searchText?.length !== 0 && !isUndefined(searchText)) {
      onChangePageSize(20);
      filteredData = filteredData.filter(
        (data) =>
          data?.skuCode?.toLowerCase()?.includes(searchText?.toLowerCase()) ||
          data?.productName?.toLowerCase().includes(searchText?.toLowerCase())
      );
    }
    parseData(filteredData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  }, [
    convertedData,
    skuCode,
    pageNo,
    pageSize,
    searchText,
    Object.keys(appliedFilters)?.length && appliedFilters,
    appliedFilters?.listInputItem?.[ListInputItemOptions?.divisions],
    appliedFilters?.listInputItem?.[ListInputItemOptions?.cfa],
  ]);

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
          return {
            divisionCode: division?.code,
            name: division?.name,
            isActive: division?.isActive,
          };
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

  useEffect(() => {
    const divisionInputItems = mapDataToInputItems(
      divisionsAPIResponse?.data?.divisions,
      'id',
      'name'
    );
    dispatch(
      addListInputItems({
        inputItems: divisionInputItems,
        key: ListInputItemOptions.divisions,
      })
    );
    const cfaInputItems = mapDataToInputItems(
      cfaSearchAPIResponse?.currentData?.cfas,
      'id',
      'supplierName'
    );
    dispatch(
      addListInputItems({
        inputItems: cfaInputItems,
        key: ListInputItemOptions.cfa,
      })
    );
  }, [
    divisionsAPIResponse?.data?.divisions,
    cfaSearchAPIResponse?.currentData?.cfas,
  ]);

  useEffect(() => {
    const skuCode = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem?.[StringInputItemOptions?.skuCode]
      : '';
    setSkuCode(skuCode);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  const parseData = async (
    data: ProductUpload[],
    startRecord?: number,
    endRecord?: number
  ) => {
    if (startRecord && endRecord) {
      data = data?.slice(startRecord - 1, endRecord);
    }

    return data?.map((item: any) => {
      const reformedItem = item;

      let productImages;
      if (item?.productImages && isString(item?.productImages)) {
        productImages = item?.productImages?.split(',');
        productImages = productImages?.map((i: string) => i?.trim());
      }

      const divisions = isObject(reformedItem?.divisionCode)
        ? reformedItem?.divisionCode
        : divisionDropdownOptions?.filter(
            (i: any) =>
              reformedItem?.divisionCode?.toLowerCase()?.trim() ===
              i?.divisionCode?.trim()?.toLowerCase()
          );
      const headDivisions = isObject(reformedItem?.headDivisionCode)
        ? reformedItem?.headDivisionCode
        : headDivisionOptions?.filter(
            (i: any) =>
              reformedItem?.headDivisionCode?.toLowerCase()?.trim() ===
              i?.code?.trim()?.toLowerCase()
          );
      const expiryBeforeAfter = isObject(reformedItem?.expiryBeforeAfter)
        ? reformedItem?.expiryBeforeAfter
        : expiryBeforeAfterOptions?.filter(
            (i: any) =>
              reformedItem?.expiryBeforeAfter?.toLowerCase()?.trim() ===
              i?.label?.trim()?.toLowerCase()
          )[0];
      const baseUnitOfMeasurement = isObject(
        reformedItem?.baseUnitOfMeasurement
      )
        ? reformedItem?.baseUnitOfMeasurement
        : uomOptions?.filter(
            (i: any) =>
              reformedItem?.baseUnitOfMeasurement?.toLowerCase()?.trim() ===
              i?.label?.trim()?.toLowerCase()
          )[0];
      const quantityMultiplier = isObject(reformedItem?.quantityMultiplier)
        ? reformedItem?.quantityMultiplier
        : qtyMultiplierOptions()?.filter(
            (i: any) =>
              reformedItem?.quantityMultiplier
                ?.toString()
                ?.toLowerCase()
                ?.trim() === i?.label?.trim()?.toLowerCase()
          )[0];
      const taxCategory = isObject(reformedItem?.taxCategory)
        ? reformedItem?.taxCategory
        : taxOptions?.filter(
            (i: any) =>
              reformedItem?.taxCategory?.toLowerCase()?.trim() ===
              i?.label?.trim()?.toLowerCase()
          )[0];
      const expiryPeriod = isObject(reformedItem?.expiryPeriod)
        ? reformedItem?.expiryPeriod
        : periodOptions?.filter(
            (i: any) =>
              reformedItem?.expiryPeriod?.toLowerCase()?.trim() ===
              i?.label?.split(' ')?.[0]?.trim()?.toLowerCase()
          )[0];

      let cfas: Location[] = [];
      const cfaArray = reformedItem?.cfa?.split(',');

      cfaArray?.forEach((cfa: any) => {
        console.log('myval: ', cfa);
        cfaSearchAPIResponse?.currentData?.cfas?.find((i) => {
          if (
            i?.fulfillmentLocationCode?.toLowerCase() ===
            cfa?.replace(/\s+/g, ' ').trim()?.toLowerCase()
          ) {
            cfas?.push(i);
          }
        });
      });

      // const cfas = isArray(reformedItem?.cfa)
      //   ? cfaSearchAPIResponse?.currentData?.cfas?.filter((cfa) => {
      //       return reformedItem?.cfa
      //         ?.map(
      //           (i: any) =>
      //             i?.cfaCode?.toLowerCase() ||
      //             i?.fulfillmentLocationCode?.toLowerCase()
      //         )
      //         ?.includes(cfa?.fulfillmentLocationCode?.toLowerCase());
      //     })
      //   : cfaSearchAPIResponse?.currentData?.cfas?.filter((cfa) => {
      //       return reformedItem?.cfa
      //         ?.toLowerCase()
      //         ?.replaceAll('"', '')
      //         ?.split(',')
      //         ?.includes(cfa?.fulfillmentLocationCode?.toLowerCase());
      //     });

      const mfdDate = reformedItem?.manufacturingDate?.includes('-')
        ? dayjs(
            reformedItem?.manufacturingDate,
            reformedItem?.manufacturingDate?.length > 8
              ? 'DD-MM-YYYY'
              : 'DD-MM-YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.manufacturingDate?.includes('/')
        ? dayjs(
            reformedItem?.manufacturingDate,
            reformedItem?.manufacturingDate?.length > 8
              ? 'DD/MM/YYYY'
              : 'DD/MM/YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.manufacturingDate;
      const expDate = reformedItem?.expiryDate?.includes('-')
        ? dayjs(
            reformedItem?.expiryDate,
            reformedItem?.expiryDate?.length > 8 ? 'DD-MM-YYYY' : 'DD-MM-YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.expiryDate?.includes('/')
        ? dayjs(
            reformedItem?.expiryDate,
            reformedItem?.expiryDate?.length > 8 ? 'DD/MM/YYYY' : 'DD/MM/YY'
          ).format('DD/MM/YYYY')
        : reformedItem?.expiryDate;
      const cfaMOQs = isString(reformedItem?.minOrderQuantity)
        ? reformedItem?.minOrderQuantity
            ?.split(',')
            ?.map((i: string) => i?.trim())
        : reformedItem?.minOrderQuantity;

      if (
        divisions ||
        cfas ||
        expiryPeriod ||
        taxCategory ||
        quantityMultiplier ||
        baseUnitOfMeasurement ||
        expiryBeforeAfter ||
        headDivisions ||
        expDate ||
        mfdDate ||
        productImages
      ) {
        return {
          ...reformedItem,
          manufacturingDate: mfdDate,
          expiryDate: expDate,
          expiryBeforeAfter: expiryBeforeAfter?.label ?? '',
          baseUnitOfMeasurement: baseUnitOfMeasurement?.label ?? '',
          quantityMultiplier: quantityMultiplier?.label ?? '',
          taxCategory: taxCategory?.label ?? '',
          expiryPeriod: expiryPeriod?.label ?? '',
          cfa: isArray(cfas) ? cfas : [],
          minOrderQuantity: isArray(cfaMOQs) ? cfaMOQs : [],
          divisionCode: [
            { ...divisions?.[0], headDivision: { ...headDivisions?.[0] } },
          ],
          country: 'IN',
          productImages: productImages,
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
        minOrderQuantity: [],
        country: 'IN',
      };
    });
  };

  useEffect(() => {
    parseData(convertedData, startRecord, endRecord).then((res) => {
      setEditableData(res);
    });
  }, [
    convertedData,
    divisionDropdownOptions?.length,
    headDivisionOptions?.length,
    cfaSearchAPIResponse?.currentData?.cfas?.length,
  ]);

  const getRowCellDataMap = (data: ProductUpload[]) => {
    return data?.map((item) => {
      return {
        productImages:
          item?.productImages?.length !== 0 ? (
            <div
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
              }}
            >
              <img src={item?.productImages?.[0]} width={60} height={60} />
              {item?.productImages?.length - 1 !== 0 && (
                <span className="primary-font-regular">
                  +{item?.productImages?.length - 1}
                </span>
              )}
            </div>
          ) : (
            '-'
          ),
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
        minOrderQuantity: isArray(item?.minOrderQuantity)
          ? item?.minOrderQuantity?.map((i: any) => i)?.join(',')
          : item?.minOrderQuantity,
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
                setSelectedProductToEditIndex(item?.id);
                setSelectedProductToEdit([
                  {
                    parentSku: '',
                    enabled: true,
                    id: item?.id,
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
              onPress={() => handleDelete(item?.id)}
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
    if (bulkProductsResponse?.isSuccess && bulkProductsResponse?.data) {
      dispatch(
        showToast({
          message: 'Bulk Products Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
    } else if (bulkProductsResponse?.isError) {
      dispatch(
        showToast({
          message: 'Bulk Products Failed!',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Failed',
        })
      );
    }
  }, [bulkProductsResponse]);

  const onChangePageNo = (newPageNo: number) => {
    if (newPageNo > pageNo) {
      setStartRecord(startRecord + pageSize);
      setEndRecord(endRecord + pageSize);
    } else {
      setStartRecord(startRecord - pageSize);
      setEndRecord(endRecord - pageSize);
    }
    setPageNo(newPageNo);
  };

  const onChangePageSize = (newPageSize: number) => {
    setPageNo(1);
    setStartRecord(1);
    setEndRecord(newPageSize);
    setPageSize(newPageSize);
  };

  console.log('editableData: ', editableData);

  const isLoading = useMemo(() => {
    return (
      divisionsAPIResponse?.isFetching ||
      divisionsAPIResponse?.isLoading ||
      listHeadDivisionAPIResponse?.isFetching ||
      listHeadDivisionAPIResponse?.isLoading ||
      cfaSearchAPIResponse?.isFetching ||
      cfaSearchAPIResponse?.isLoading
    );
  }, [divisionsAPIResponse, listHeadDivisionAPIResponse, cfaSearchAPIResponse]);

  if (isLoading) {
    return (
      <div style={{ backgroundColor: '#fff', display: 'flex', flex: 1 }}>
        <TableSkeleton columnCount={5} />
      </div>
    );
  }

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
          right={['search', 'filter', 'pagination']}
          heading={{
            text: `Imported ${fileData?.length} ${
              fileData?.length > 1 ? 'Products' : 'Product'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.divisions,
              ListInputItemOptions.cfa,
            ],
            stringInputItemOptions: [StringInputItemOptions.skuCode],
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalRecords,
            setPageNo: onChangePageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onChangePageSize,
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            placeholderText: 'Search by Product Name, SKU Code',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {editableData?.length === 0 ? (
        <EmptyView
          minHeight={'0'}
          image={SVGS.NoProducts}
          header={'No products available.'}
          subHeader={''}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? [])}
            wrapperClassName="fixActionColumn"
          />
          <View
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={
                bulkProductsResponse?.isLoading
                  ? 'Please Wait...'
                  : `${convertedData?.length > 0 ? 'Upload' : ''} ${
                      convertedData?.length
                    } ${
                      convertedData?.length > 1 || convertedData?.length === 0
                        ? 'Products'
                        : 'Product'
                    }`
              }
              onPress={uploadProducts}
              disabled={
                bulkProductsResponse?.isLoading || convertedData?.length === 0
              }
              outerStyle={{ width: 180 }}
              gradientColors={
                bulkProductsResponse?.isLoading || convertedData?.length === 0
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
        </View>
      )}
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
