import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useDrawer } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import { SelectChangeEvent } from '@mui/material';
import dayjs from 'dayjs';
import { ProductDrawerCfaSection } from './product-drawer-cfa-section';
import {
  AllInclusiveDrawer,
  ThemeContext,
  WarningModal,
  colors,
  expiryBeforeAfterOptions,
  periodOptions,
  qtyMultiplierOptions,
  taxOptions,
  uomOptions,
} from '@zonofi/shared';
import {
  Cfa,
  CreateProductRequest,
  Location,
  Product,
  ProductDivisionSummary,
  ProductFormDetails,
  ProductVariantList,
  dispatch,
  ErrorVariants,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useGetCategoriesMutation,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  usePostProductDetailsMutation,
  getWorkspaceId,
  useAssignCategoryToProductMutation,
  Categories,
  isOpenDrawerProps,
} from '@zonofi/seller-rtk-store';
import { Switch } from 'react-native-paper';
import { isArray, isObject } from 'lodash';
import _ from 'lodash';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import {
  CategoryItem,
  CategoryObj,
} from '../product-category-map/product-category-map';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import './product-add-drawer.scss';

type ExtendedCategory = {
  [key: string]: CategoryObj[];
};

type AllCategories = {
  [key: string]: CategoryObj;
};

interface ProductAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getProducts: () => any;
  productDetailsResponse: Product[];
  productDetailsResponseIsLoading: boolean;
  productDetailsDivisionSummary: ProductDivisionSummary | undefined;
  isBulkEdit?: boolean;
  handleEdit?: (val: any) => any;
}

export const ProductAddDrawer: React.FC<ProductAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getProducts,
  productDetailsResponse,
  productDetailsResponseIsLoading,
  productDetailsDivisionSummary,
  handleEdit,
  isBulkEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [allCategories, setAllCategories] = useState<AllCategories>();
  const [openHeadDivisionOption, setOpenHeadDivisionOption] =
    useState<boolean>(false);
  const [extendCategoryList, setExtendCategoryList] =
    useState<ExtendedCategory>({});
  const [assignCategoriesToProduct, assignCategoriesToProductResponse] =
    useAssignCategoryToProductMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const [categoriesList, setCategoriesList] = useState<CategoryObj[]>([]);
  const [extendedIds, setExtendedIds] = useState<number[]>([]);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const detailsInitialState: ProductFormDetails = useMemo(() => {
    return {
      id: 0,
      productId: 0,
      productVariantId: 0,
      title: '',
      sku: '',
      description: '',
      upc: '',
      hsn: '',
      headDivision: {
        value: '',
        label: '',
      },
      division: {
        value: '',
        label: '',
      },
      collection: '',
      pts: '',
      ptr: '',
      mrp: '',
      tax: {
        value: '',
        label: '',
      },
      uom: {
        value: '',
        label: '',
      },
      packSize: '',
      boxQty: '',
      category: {
        value: '',
        label: '',
      },
      currentStock: '',
      cfaInventory: '',
      sales: '',
      inventoryDays: '',
      sortOrder: '',
      minOrderQty: '',
      maxOrderQty: '',
      qtyMultiplier: {
        label: '',
        value: '',
      },
      conditions: '',
      zins: false,
      shelfLife: '',
      grossWeight: '',
      netWeight: '',
      volume: '',
      cfas: [],
      manufacturingDate: '',
      expiryDate: '',
      warrentyInformation: '',

      expiryBeforeAfter: {
        value: '',
        label: '',
      },
      period: {
        value: '',
        label: '',
      },
      erpId: '',
      erpUOM: '',
      erpEAN: '',
      erpPriceUOM: '',
      enableErp: false,
      quantity: '',
    };
  }, []);
  const [productDetails, setProductDetails] =
    useState<ProductFormDetails>(detailsInitialState);
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [divisionOptions, setDivisionOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [categorySelectedOptions, setCategorySelectedOptions] = useState<
    {
      value: number;
      label: string;
    }[]
  >([]);

  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [headDivisionData, setHeadDivisionData] = useState<any>([]);

  const onCloseAddProductDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getProducts();
    } else {
      setProductDetails(detailsInitialState);
    }
  };

  const isCfaEdited = (editedCfas: Location[], existingCfas: Cfa[]) => {
    const existingIds = existingCfas?.map((cfa) => cfa?.cfaId);
    const editedIds = editedCfas?.map((cfa) => cfa?.id);

    if (existingIds.length !== editedIds.length) {
      return true;
    }
    const sortedArr1 = existingIds.slice().sort();
    const sortedArr2 = editedIds.slice().sort();

    for (let i = 0; i < sortedArr1.length; i++) {
      if (sortedArr1[i] !== sortedArr2[i]) {
        return true;
      }
    }
    let isMOQUpdated = false;
    //@ts-ignore
    existingCfas.forEach((cfa) => {
      const editedMOQ = editedCfas.find(
        (item) => item.id === cfa.cfaId
      )?.minOrderQty;

      if (cfa.minOrderQty !== editedMOQ) {
        isMOQUpdated = true;
      }
    });

    if (isMOQUpdated) {
      return isMOQUpdated;
    }

    return false;
  };

  React.useEffect(() => {
    listCategoriesAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      toplevelOnly: false,
      includeProductCount: true,
    });
  }, [isOpenDrawer]);

  const returnChildernData = (category: CategoryObj, fromRes: boolean) => {
    let categoriesObjData: CategoryItem = {};
    listCategoriesAPIResponse?.data?.individualCategories?.forEach((item) => {
      categoriesObjData = {
        ...categoriesObjData,
        [item?.id]: {
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
        },
      };
    });
    const children = category?.childrenData?.map((item) => {
      const selected =
        listCategoriesAPIResponse?.data?.individualCategories?.find(
          (x) => x?.id === item?.id
        );
      return {
        id: item?.id,
        categoryName: categoriesObjData[item?.id]?.categoryName,
        categoryCode: categoriesObjData[item?.id]?.categoryCode,
        childrenData: selected?.children?.map((x) => categoriesObjData[x?.id]),
        parentData: null,
      };
    });
    if (fromRes) {
      return children;
    } else {
      setExtendCategoryList({
        ...extendCategoryList,
        [category.id]: children,
      });
      return undefined;
    }
  };

  const getCfas = () => {
    let divisionCFACodes: any[] = [];

    if (
      productDetailsDivisionSummary?.divisionCode !==
      productDetails?.division?.value
    ) {
      if (productDetails?.cfas?.length) {
        productDetails?.cfas?.forEach((cfa) => {
          divisionCFACodes?.push({
            cfaCode: cfa?.fulfillmentLocationCode,
            divisionCode: productDetails?.division?.value,
            minOrderQty: cfa?.minOrderQty,
            isActive: cfa?.isActive,
          });
        });
      } else {
        divisionCFACodes?.push({
          divisionCode: productDetails?.division?.value,
        });
      }
    } else if (
      productDetailsDivisionSummary?.divisionCode ===
      productDetails?.division?.value
    ) {
      let editedCfas = productDetails?.cfas;
      let existingCfas =
        productDetailsResponse?.[0]?.productVariants?.[0]?.cfas;
      if (
              editedCfas &&
              existingCfas &&
              isCfaEdited(editedCfas, existingCfas)
            ) {
              if (productDetails?.cfas?.length) {
                productDetails?.cfas?.forEach((cfa) => {
                  divisionCFACodes?.push({
                    cfaCode: cfa?.fulfillmentLocationCode,
                    divisionCode: productDetails?.division?.value,
                    isActive: cfa?.isActive,
                    minOrderQty: cfa?.minOrderQty,
                  });
                });
              }
            }
    }

    return divisionCFACodes?.length > 0 ? divisionCFACodes : [];
  };

  const onSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }

    let productVariant: ProductVariantList = {
      name: productDetails?.title,
      sku: productDetails?.sku,
      sortOrder: 0,
      shortName: productDetails?.title,
      shortDescription: productDetails?.description,
      taxCategoryCode: productDetails?.tax?.value,
      hsnCode: productDetails?.hsn,
      baseUom: productDetails?.uom?.value,
      packSize: Number(productDetails?.packSize),
      minOrderQty: Number(productDetails?.minOrderQty),
      maxOrderQty: Number(productDetails?.maxOrderQty),
      qtyMultiplier: Number(productDetails?.qtyMultiplier?.value),
      grossWeight: Number(productDetails?.grossWeight),
      netWeight: Number(productDetails?.netWeight),
      volume: Number(productDetails?.volume),
      warrentyInformation: productDetails?.warrentyInformation || '',
      condition: productDetails?.conditions,
      facets: [],
      MRP: Number(productDetails?.mrp) * 100,
      PTR: Number(productDetails?.ptr) * 100,
      price: Number(productDetails?.pts) * 100,
      upcCode: productDetails?.upc,
      stock: Number(productDetails?.currentStock),
      ZINS: productDetails?.zins,
      listPrice: 0,
      sales: Number(productDetails?.sales),
      minRemShelfLife: Number(productDetails?.shelfLife),

      expiryDate: productDetails?.expiryDate
        ? dayjs(productDetails?.expiryDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
        : '',
      manufacturingDate: productDetails?.manufacturingDate
        ? dayjs(productDetails?.manufacturingDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )
        : '',
      bestBeforeOrAfter: productDetails?.expiryBeforeAfter?.value,
      bestAfter: productDetails?.period?.value,
      ean: productDetails?.erpEAN?.toString() || '',
      erpId: productDetails?.erpId || '',
      erpUOM: productDetails?.erpUOM || '',
      erpPriceUOM: productDetails?.erpPriceUOM || '',
      quantity: Number(productDetails?.quantity) || 0,
    };
    if (productDetails?.id !== 0) {
      productVariant = {
        ...productVariant,
        id: productDetails?.id,
        productId: productDetails?.productId,
        productVariantId: productDetails?.productVariantId,
      };
    }
    let createBody: CreateProductRequest = {
      parentSku: productDetails?.sku,
      name: productDetails?.title,
      productVariants: [productVariant],
      customFields: {},
      productAttributes: [
        {
          baseUom: productDetails?.uom?.value ?? '0',
          packSize: Number(productDetails?.packSize),
        },
      ],
    };

    const cfas: any = getCfas();

    if (cfas?.length > 0) {
      createBody = {
        ...createBody,
        divisionCFACodes: cfas,
      };
    }

    assignCategoriesToProduct({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      productVariantIds: productDetails?.productVariantId
        ? [productDetails?.productVariantId]
        : [],
      categoryIds: categorySelectedOptions?.map((item) => item?.value),
    });

    createProduct({
      workspaceId: selectedPrincipal?.sellerId,
      body: createBody,
    });

    setProductDetails(detailsInitialState);
    setCategoriesList([]);
  };

  const onBulkSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }
    const newObj = {
      productName: productDetails?.title,
      description: productDetails?.description,
      skuCode: productDetails?.sku,
      upcCode: productDetails?.upc,
      hsnCode: productDetails?.hsn,
      headDivisionCode: productDetails?.headDivision?.value ?? '',
      divisionCode: productDetails?.division?.value,
      manufacturingDate: isObject(productDetails?.manufacturingDate)
        ? dayjs(productDetails?.manufacturingDate).format('DD/MM/YYYY')
        : productDetails?.manufacturingDate,
      expiryDate: isObject(productDetails?.expiryDate)
        ? dayjs(productDetails?.expiryDate).format('DD/MM/YYYY')
        : productDetails?.expiryDate,
      expiryBeforeAfter: productDetails?.expiryBeforeAfter?.value,
      expiryPeriod: productDetails?.period,
      buyerPrice: productDetails?.pts,
      sellerPrice: productDetails?.ptr,
      mrp: productDetails?.mrp,
      taxCategory: productDetails?.tax?.value,
      minOrderQuantity: Number(productDetails?.minOrderQty),
      maxOrderQuantity: Number(productDetails?.maxOrderQty),
      baseUnitOfMeasurement: productDetails?.uom?.value,
      quantity: Number(productDetails?.quantity) || 0,
      packSize: Number(productDetails?.packSize),
      quantityMultiplier: Number(productDetails?.qtyMultiplier?.value),
      currentStock: Number(productDetails?.currentStock),
      cfaInventory: productDetails?.cfaInventory,
      sales: Number(productDetails?.sales),
      inventoryDays: productDetails?.inventoryDays,
      sortOrder: productDetails?.sortOrder ?? 0,
      shelfLife: Number(productDetails?.shelfLife),
      conditions: productDetails?.conditions,
      warrantyInformation: productDetails?.warrentyInformation || '',
      grossWeight: Number(productDetails?.grossWeight),
      netWeight: Number(productDetails?.netWeight),
      volume: Number(productDetails?.volume),
      cfa: getCfas(),
    };
    handleEdit && handleEdit(newObj);
    onCloseAddProductDrawer(true);
    setFormEdited(false);
    setProductDetails(detailsInitialState);
    setCategoriesList([]);
  };

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onChangeDate = (e: any, name: string) => {
    setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e,
      };
    });
  };

  const onChangeDropdown = (
    e: SelectChangeEvent<string> | any,
    name: string
  ) => {
    //@ts-ignore
    const selectedDropdownOptions = dropdownOptions[name];
    let selectedOption = {
      label: '',
      value: '',
    };

    selectedDropdownOptions?.forEach(
      (option: { value: string; label: string }) => {
        if (option?.value === (e?.target?.value || e)) {
          selectedOption = option;
        }
      }
    );

    if (name === 'headDivision') {
      setProductDetails((prevState) => {
        return {
          ...prevState,
          division: {
            label: '',
            value: '',
          },
        };
      });
    }

    if (name === 'division') {
      const selectedDivision = listDivisionAPIResponse?.data?.divisions?.filter(
        (division) => {
          return division?.code === e;
        }
      )[0];
      if (selectedDivision && selectedDivision?.headDivision) {
        //@ts-ignore
        // setHeadDivisionOptions((prevState) => {
        //   return [
        //     ...prevState,
        //     {
        //       label: selectedDivision?.headDivision?.name,
        //       value: selectedDivision?.headDivision?.code,
        //     },
        //   ];
        // });
        setProductDetails((prevState) => {
          return {
            ...prevState,
            headDivision: {
              label: selectedDivision?.headDivision?.name
                ? `${selectedDivision?.headDivision?.name} (${selectedDivision?.name})`
                : prevState?.headDivision?.label,
              value:
                selectedDivision?.headDivision?.code ??
                prevState?.headDivision?.value,
            },
          };
        });
      }
    }

    setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
  };

  const onOpenHeadDivisionDropdown = () => {
    listHeadDivisionAPI(selectedPrincipal.sellerId);
    listDivisionAPI({
      workspaceId: selectedPrincipal.sellerId,
    });
    setOpenHeadDivisionOption(true);
  };

  const onOpenDivisionDropdown = (headDivision?: string) => {
    if (headDivision) {
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
        headDivisionCode: headDivision,
      });
    } else {
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
      });
    }
  };

  const dropdownOptions = {
    headDivision: headDivisionOptions,
    division: divisionOptions,
    tax: taxOptions,
    expiryBeforeAfter: expiryBeforeAfterOptions,
    period: periodOptions,
    qtyMultiplier: qtyMultiplierOptions(),
    uom: uomOptions,
  };

  const ERPHeaderToggle = useMemo(() => {
    return (
      <Switch
        value={productDetails?.enableErp}
        onValueChange={() =>
          setProductDetails((prevState) => {
            return {
              ...prevState,
              enableErp: !prevState?.enableErp,
            };
          })
        }
        style={[
          {
            backgroundColor: productDetails?.enableErp ? '#4481B4' : '#808285',
            height: 20,
            borderRadius: 14,
            marginLeft: 8,
          },
        ]}
        color="#fff"
        trackColor={{ false: '#808285', true: '#4481B4' }}
        thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
      />
    );
  }, [productDetails]);

  const drawerConfig = useAppSelector(getConfigByDrawerKey('ProductDrawer'));

  const getOption = (item: CategoryObj, marginLeft: number) => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <TouchableOpacity
            style={[
              {
                flexDirection: 'row',
                height: 35,
                alignItems: 'center',
                paddingLeft: 10,
                width: '100%',
                marginLeft,
                backgroundColor: hovered
                  ? theme.enableEdit
                    ? theme.input.label
                    : '#4481B41A'
                  : 'transparent',
              },
            ]}
            onPress={() => {
              if (item?.childrenData && item?.childrenData?.length > 0) {
                if (extendedIds?.includes(item?.id)) {
                  setExtendedIds(extendedIds?.filter((x) => x !== item?.id));
                } else {
                  allCategories &&
                    returnChildernData(allCategories[item?.id], false);
                  setExtendedIds([...extendedIds, item?.id]);
                }
              }
            }}
          >
            {item?.childrenData && item?.childrenData?.length > 0 && (
              <Icon
                type={'antdesign'}
                name={
                  extendedIds?.includes(item.id) ? 'caretdown' : 'caretright'
                }
                color={'#B3B9C4'}
                size={12}
                style={{ marginRight: 4 }}
              />
            )}
            {_.isEmpty(item?.childrenData) && (
              <img
                src={
                  categorySelectedOptions
                    ?.map((x) => x?.value)
                    ?.includes(item?.id) &&
                  !_.isEmpty(categorySelectedOptions?.map((x) => x?.value))
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
                }
                style={{
                  height: 15,
                  width: 15,
                  zIndex: 932432424,
                }}
                alt=""
                onClick={() => {
                  setFormEdited(true);
                  if (
                    categorySelectedOptions
                      ?.map((x) => x?.value)
                      ?.includes(item?.id)
                  ) {
                    setCategorySelectedOptions(
                      categorySelectedOptions?.filter(
                        (x) => x?.value !== item?.id
                      )
                    );
                  } else {
                    setCategorySelectedOptions([
                      ...categorySelectedOptions,
                      { label: item?.categoryName, value: item?.id },
                    ]);
                  }
                }}
              />
            )}

            <Text
              style={{
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                marginLeft: 4,
              }}
            >
              {item?.categoryName}
            </Text>
          </TouchableOpacity>
        )}
      </Hoverable>
    );
  };

  const renderOptionsRecursively = (
    category: CategoryObj,
    indentLevel: number
  ): JSX.Element => {
    return (
      <>
        {getOption(category, indentLevel)}
        {extendedIds.includes(category.id) &&
          extendCategoryList[category.id] &&
          extendCategoryList[category.id].map((subCategory: CategoryObj) =>
            renderOptionsRecursively(subCategory, indentLevel + 20)
          )}
      </>
    );
  };

  const renderCategoriesOptions = () => {
    return (
      <View
        style={[
          //@ts-ignore
          {
            borderColor: colors.chineseWhite.primary,
            backgroundColor: theme.dropDown.background,
            borderRadius: 4,
            borderStyle: 'solid',
            borderWidth: 1,
            elevation: 3,
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.6,
            shadowRadius: 6,
            paddingVertical: 8,
            width: '32vw',
            height: 378,
            // position: 'absolute',
            zIndex: 420000,
            marginTop: -8,
          },
        ]}
      >
        <ScrollView
          style={{ height: 378, width: '100%' }}
          contentContainerStyle={{ flexDirection: 'column' }}
          showsVerticalScrollIndicator={true}
        >
          {categoriesList?.map((category) =>
            renderOptionsRecursively(category, 0)
          )}
        </ScrollView>
      </View>
    );
  };

  const onDivisionClick = (code: string, name: string) => {
    setProductDetails((prevState) => {
      return {
        ...prevState,
        headDivision: {
          value: code,
          label: name,
        },
        division: {
          value: code,
          label: name,
        },
      };
    });
    setOpenHeadDivisionOption(false);
  };

  const renderHeadDivisionOptions = () => {
    return (
      <>
        {headDivisionData.map((item) => (
          <>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: '#000000',
              }}
            >
              {item?.code}
            </span>
            <div className="head-divison-option-list">
              {item?.data?.map((subHead) => (
                <span
                  onClick={() => {
                    onDivisionClick(subHead?.code, subHead.name);
                  }}
                  className="head-divison-option"
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: '14px',
                    color: '#000000',
                    padding: '4px 8px',
                  }}
                >
                  {subHead.name}
                </span>
              ))}
            </div>
          </>
        ))}
      </>
    );
  };

  const { tabs, inputValidator } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: productDetails,
    tabIcons: [
      {
        icon: SVGS.Details,
        focused: SVGS.DetailsBlue,
      },
      {
        icon: SVGS.Inventory,
        focused: SVGS.InventoryBlue,
      },
      {
        icon: SVGS.CFA,
        focused: SVGS.CFAblue,
      },
    ],
    dropdownOptions: dropdownOptions,
    selectedOptions: {
      category: categorySelectedOptions,
    },
    onChangeSelectedOptions: {
      category: setCategorySelectedOptions,
    },
    onOpenDropdown: {
      headDivision: onOpenHeadDivisionDropdown,
      division: onOpenDivisionDropdown,
    },
    onChangeDropdown: onChangeDropdown,
    customDropdown: {
      category: renderCategoriesOptions(),
      headDivision: renderHeadDivisionOptions(),
    },
    openDropDown: {
      headDivision: openHeadDivisionOption,
    },
    onChangeDate: onChangeDate,
    customSectionComponent: {
      cfaLink: (
        <ProductDrawerCfaSection
          productDetails={productDetails}
          setFormEdited={setFormEdited}
          setProductDetails={setProductDetails}
        />
      ),
    },
    // customSectionHeaderComponent: {
    //   erp: ERPHeaderToggle,
    // },
    dropdownLoading: {
      headDivision: listHeadDivisionAPIResponse?.isLoading,
      division: listDivisionAPIResponse?.isLoading,
    },
    disabledInputs: {
      title: productDetails?.id ? true : false,
      sku: productDetails?.id ? true : false,
      erpId: !productDetails?.enableErp,
      erpEAN: !productDetails?.enableErp,
      erpPriceUOM: !productDetails?.enableErp,
      erpUOM: !productDetails?.enableErp,
    },
  });

  useEffect(() => {
    if (productDetailsResponse?.length) {
      const details = productDetailsResponse[0]?.productVariants[0];

      const options = details?.categories?.map((x) => ({
        label: x?.categoryName,
        value: x?.categoryId,
      }));
      setCategorySelectedOptions(options ?? []);
      setDivisionOptions([
        {
          value: details?.division?.[0]?.divisionCode ?? '',
          label: details?.division?.[0]?.name ?? '',
        },
      ]);
      setHeadDivisionOptions([
        {
          value: details?.division?.[0]?.headDivision?.code ?? '',
          label: details?.division?.[0]?.headDivision?.name ?? '',
        },
      ]);
      setProductDetails({
        id: details?.id,
        productId: details?.productId,
        productVariantId: details?.productVariantId,
        title: details?.name,
        sku: details?.sku,
        description: details?.shortDescription ?? '',
        upc: details?.upcCode?.toString() ?? '',
        hsn: details?.hsnCode?.toString() ?? '',
        division: {
          value: details?.division?.[0]?.divisionCode ?? '',
          label: details?.division?.[0]?.name ?? '',
        },
        headDivision: {
          value: details?.division?.[0]?.headDivision?.code ?? '',
          label:
            `${details?.division?.[0]?.headDivision?.name} (${details?.division?.[0]?.name})` ??
            '',
        },
        category: {
          label: details?.categoryName ?? '',
          value: details?.categoryCode ?? '',
        },
        collection: '',
        pts: details?.price
          ? isBulkEdit
            ? details?.price?.toString()
            : (details?.price / 100).toFixed(2)
          : '',
        ptr: details?.PTR
          ? isBulkEdit
            ? details?.PTR?.toString()
            : (details?.PTR / 100).toFixed(2)
          : '',
        mrp: details?.MRP
          ? isBulkEdit
            ? details?.MRP?.toString()
            : (details?.MRP / 100).toFixed(2)
          : '',
        tax: {
          value: details?.taxCategory?.name,
          label: details?.taxCategory?.name,
        },
        uom: {
          label: details?.baseUom?.toString() ?? '',
          value: details?.baseUom?.toString() ?? '',
        },
        packSize: details?.packSize?.toString(),
        boxQty: '',
        currentStock: details?.stock?.toString() ?? '',
        cfaInventory: '',
        sales: details?.sales?.toString() ?? '',
        inventoryDays: '',
        sortOrder: details?.sortOrder?.toString(),
        minOrderQty: details?.minOrderQty?.toString(),
        maxOrderQty: details?.maxOrderQty?.toString(),
        qtyMultiplier: {
          value: details?.qtyMultiplier?.toString(),
          label: details?.qtyMultiplier?.toString(),
        },
        conditions: details?.condition,
        zins: false,
        shelfLife: details?.minRemShelfLife?.toString() ?? '',
        grossWeight: details?.grossWeight?.toString(),
        netWeight: details?.netWeight?.toString(),
        volume: details?.volume?.toString(),
        cfas: isArray(details?.cfas)
          ? details?.cfas?.map((cfa) => {
              return {
                fulfillmentLocationCode:
                  (cfa?.cfaCode || cfa?.fulfillmentLocationCode) ?? '',
                supplierName: cfa?.supplierName,
                divisionData: [],
                id: cfa?.cfaId || cfa?.id,
                physicalAddress: cfa?.physicalAddress,
                fulfillmentAddress: cfa?.fulfillmentAddress,
                GSTNumber: cfa?.GSTNumber,
                PAN: cfa?.businessPan,
                state: cfa?.state?.name,
                postalCode: cfa?.postalCode,
                numberOfCustomers: 0,
                numberOfDivisions: 0,
                phone: cfa?.phone,
                isActive: cfa?.isActive,
                minOrderQty: cfa?.minOrderQty || 1,
              };
            })
          : [],
        manufacturingDate: details?.manufacturingDate?.includes('-')
          ? dayjs(details?.manufacturingDate, 'YYYY-MM-DD').format('DD/MM/YYYY')
          : details?.manufacturingDate,
        expiryDate: details?.expiryDate?.includes('-')
          ? dayjs(details?.expiryDate, 'YYYY-MM-DD').format('DD/MM/YYYY')
          : details?.expiryDate,
        expiryBeforeAfter: {
          label: details?.bestBeforeOrAfter,
          value: details?.bestBeforeOrAfter,
        },
        period: {
          label: details?.bestAfter,
          value: details?.bestAfter,
        },
        warrentyInformation: details?.warrentyInformation,
        erpEAN: details?.ean,
        erpId: details?.erpId,
        erpPriceUOM: details?.erpPriceUOM,
        erpUOM: details?.erpUOM,
        enableErp:
          details?.erpId ||
          details?.erpPriceUOM ||
          details?.erpUOM ||
          details?.ean
            ? true
            : false,
        quantity: details?.quantity,
      });
    }
  }, [productDetailsResponse]);

  useEffect(() => {
    if (createProductResponse?.isSuccess) {
      if (createProductResponse?.data?.message === 'success') {
        if (productDetails?.id) {
          dispatch(
            showToast({
              message: 'Product details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'Product created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
        onCloseAddProductDrawer(true);
        setFormEdited(false);
      }
    } else if (createProductResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createProductResponse?.error as any)?.data?.message,
      });
    }
  }, [createProductResponse]);

  const extractHeadDivisionData = (data: any) => {
    const result: { code: string; data: any }[] = [];

    data.forEach((item: any) => {
      const existing = result.find(
        (entry) => entry.code === item.headDivision.code
      );

      if (existing) {
        existing.data.push({name:item.name, code:item.code});
      } else {
        result.push({
          code: item.headDivision.code,
          data: [{ name: item.name, code: item.code }],
        });
      }
    });

    return result;
  };

  useEffect(() => {
    if (listDivisionAPIResponse?.isSuccess) {
      const divisionList = listDivisionAPIResponse?.data?.divisions?.map(
        (division) => {
          return { value: division?.code, label: division?.name };
        }
      );
      setDivisionOptions(divisionList);
      const extractData = extractHeadDivisionData(
        listDivisionAPIResponse.data.divisions
      );
      setHeadDivisionData(extractData);
      console.log(
        'extractHeadDivisionDat',
        extractHeadDivisionData(listDivisionAPIResponse.data.divisions)
      );
    }
  }, [listDivisionAPIResponse]);

  useEffect(() => {
    if (
      listCategoriesAPIResponse?.data &&
      listCategoriesAPIResponse?.isSuccess &&
      !_.isEmpty(listCategoriesAPIResponse?.data?.individualCategories)
    ) {
      let categoriesObjData: CategoryItem = {};
      listCategoriesAPIResponse?.data?.individualCategories.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.name,
            categoryCode: item?.categoryCode,
          },
        };
      });

      const categoriesRoots =
        listCategoriesAPIResponse?.data?.individualCategories?.map((item) => ({
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          parentData: categoriesObjData[item?.parentId] ?? null,
        }));

      let allCategories: AllCategories = {};
      categoriesRoots?.forEach((item) => {
        allCategories = {
          ...allCategories,
          [item?.id]: item,
        };
      });

      setAllCategories(allCategories);

      const rootCategories: CategoryObj[] = categoriesRoots?.filter(
        (x) => x?.parentData === null
      );

      const details: any =
        productDetailsResponse?.length > 0
          ? productDetailsResponse[0]?.productVariants[0]
          : {};

      const existingCategoryIds = details?.categories?.map(
        (x) => x?.categoryId
      );

      let extendedIds: number[] = [];
      let tempExtendedIds: number[] = [];
      let extendCategory: ExtendedCategory = {};
      let tempExtendCategory: ExtendedCategory = {};
      const checkIsSelected = (category: CategoryObj) => {
        if (!existingCategoryIds?.includes(category.id)) {
          tempExtendedIds = [...tempExtendedIds, category.id];
          const categoryChild = returnChildernData(
            allCategories[category.id],
            true
          );
          tempExtendCategory = {
            ...tempExtendCategory,
            [category.id]: categoryChild,
          };
        }

        if (category?.childrenData && category?.childrenData?.length > 0) {
          category?.childrenData?.forEach((each) => {
            if (existingCategoryIds?.includes(each.id)) {
              extendedIds = [...tempExtendedIds, each.id];
              tempExtendedIds = [];
              extendCategory = tempExtendCategory;
              tempExtendCategory = {};
            } else {
              const extendCategoryChild = returnChildernData(
                allCategories[each?.id],
                true
              );
              if (extendCategoryChild) {
                tempExtendCategory = {
                  ...tempExtendCategory,
                  [each?.id]: extendCategoryChild,
                };
              }

              each?.id && checkIsSelected(allCategories[each?.id]);
            }
          });
        }
      };

      rootCategories?.forEach((category) => {
        checkIsSelected(category);
      });
      setExtendCategoryList(extendCategory);
      setExtendedIds(extendedIds);

      setCategoriesList(rootCategories);
    }
  }, [listCategoriesAPIResponse, productDetailsResponse]);

  useEffect(() => {
    if (listHeadDivisionAPIResponse?.isSuccess) {
      const headDivisionList = listHeadDivisionAPIResponse?.data?.map(
        (headDivision) => {
          return { value: headDivision?.code, label: headDivision?.name };
        }
      );
      setHeadDivisionOptions((prevState) => {
        return headDivisionList;
      });
    }
  }, [listHeadDivisionAPIResponse]);

  return (
    <div>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddProductDrawer}
        type={isOpenDrawer?.type}
        isLoading={productDetailsResponseIsLoading}
        isError={false}
        btnIsLoading={createProductResponse?.isLoading}
        btnText={createProductResponse.isLoading ? 'Please Wait...' : 'Save'}
        isBtnDisabled={!formEdited}
        onSubmit={isBulkEdit ? onBulkSave : onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Product"
      />
      <WarningModal
        open={errorModal.show}
        onClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        heading={
          productDetails?.id
            ? 'Product Update Failed!'
            : 'Product Creation Failed!'
        }
        content={errorModal.message}
        cancelButton={{
          text: 'Discard',
          onPress: () => {
            setErrorModal({
              show: false,
              message: '',
            });
            onCloseAddProductDrawer(false);
            setFormEdited(false);
          },
        }}
        primaryButton={{
          text: 'Continue Editing',
          onPress: () =>
            setErrorModal({
              show: false,
              message: '',
            }),
        }}
      />
    </div>
  );
};
