import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useDrawer } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import { SelectChangeEvent } from '@mui/material';
import dayjs from 'dayjs';
import { ProductDrawerCfaSection } from './product-drawer-cfa-section';
import {
  AllInclusiveDrawer,
  ErrorVariants,
  ThemeContext,
  WarningModal,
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
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useGetCategoriesMutation,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  usePostProductDetailsMutation,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { Switch } from 'react-native-paper';
import { isArray, isObject } from 'lodash';
import _ from 'lodash';

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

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
  const workspaceId_ = useAppSelector(getWorkspaceId);

  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const [listCategoriesAPI, listCategoriesAPIResponse] =
    useGetCategoriesMutation();
  const [listCategoryByCodeAPI, listCategoryByCodeResponse] =
    useGetCategoriesMutation();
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
  const [categoryOptions, setCategoryOptions] = useState<
    {
      value: string;
      label: string;
      child: boolean;
    }[]
  >([]);

  const [subCategariesOptions, setSubCategariesOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });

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

    return false;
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
      if (editedCfas && existingCfas && isCfaEdited(editedCfas, existingCfas)) {
        if (productDetails?.cfas?.length) {
          productDetails?.cfas?.forEach((cfa) => {
            divisionCFACodes?.push({
              cfaCode: cfa?.fulfillmentLocationCode,
              divisionCode: productDetails?.division?.value,
              isActive: cfa?.isActive,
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
      categories: [
        {
          category: productDetails?.category?.label,
        },
      ],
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
    createProduct({
      workspaceId: selectedPrincipal?.sellerId,
      body: createBody,
    });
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
    if (name === 'category') {
      const category = categoryOptions?.find((x) => x?.value === e);
      setProductDetails((prevState) => {
        return {
          ...prevState,
          category: {
            label:  category?.label ?? '',
            value: category?.value ?? '',
          }
        };
      });
    }

    if (name === 'subCategory') {
      const category = subCategariesOptions?.find((x) => x?.value === e);
      setProductDetails((prevState) => {
        return {
          ...prevState,
          category: {
            label:  category?.label ?? '',
            value: category?.value ?? '',
          }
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
  };

  const onOpenCategoryDropdown = () => {
    listCategoriesAPI({
      workspaceId: workspaceId_,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      pageSize: 100,
      pageNo: 1,
      toplevelOnly: false,
      includeProductCount: true,
      sortOrder: 'ASC',
    });
  };

  const onOpenSubCategoryDropdown = (categoryCode: string) => {
    listCategoryByCodeAPI({
      workspaceId: workspaceId_,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      toplevelOnly: false,
      includeProductCount: true,
      categoryCode: categoryCode,
    });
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
    category: categoryOptions,
    subCategory: subCategariesOptions,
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
    onOpenDropdown: {
      headDivision: onOpenHeadDivisionDropdown,
      division: onOpenDivisionDropdown,
      category: onOpenCategoryDropdown,
      subCategory: onOpenSubCategoryDropdown,
    },
    onChangeDropdown: onChangeDropdown,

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
      category: listCategoriesAPIResponse?.isLoading,
      subCategory: listCategoryByCodeResponse?.isLoading,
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
        } ,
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

  useEffect(() => {
    if (listDivisionAPIResponse?.isSuccess) {
      const divisionList = listDivisionAPIResponse?.data?.divisions?.map(
        (division) => {
          return { value: division?.code, label: division?.name };
        }
      );
      setDivisionOptions(divisionList);
    }
  }, [listDivisionAPIResponse]);

  useEffect(() => {
    if (
      listCategoriesAPIResponse?.isSuccess &&
      listCategoriesAPIResponse?.data?.categories &&
      !_.isEmpty(listCategoriesAPIResponse?.data?.categories)
    ) {
      let categoriesObjData: any = {};
      listCategoriesAPIResponse?.data?.categories.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.translations[0]?.name,
            categoryCode: item?.translations[0]?.categoryCode,
          },
        };
      });

      const categoriesRoots = listCategoriesAPIResponse?.data?.categories.map(
        (item) => ({
          id: item?.id,
          categoryName: item?.translations[0]?.name,
          categoryCode: item?.translations[0]?.categoryCode,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          parentData: categoriesObjData[item?.parent?.id] ?? null,
        })
      );
      const parentCategories = categoriesRoots?.filter(
        (x) => x?.parentData === null
      );

      const parentCategoriesList = parentCategories?.map((category) => {
        return {
          label: category.categoryName,
          value: category.categoryCode,
          child: category?.childrenData?.length > 0,
        };
      });
      setCategoryOptions(parentCategoriesList);
    }
  }, [listCategoriesAPIResponse]);

  useEffect(() => {
    if (
      listCategoryByCodeResponse?.data?.categories &&
      !_.isEmpty(listCategoryByCodeResponse?.data?.categories) &&
      listCategoryByCodeResponse?.isSuccess
    ) {
      const parentCategoriesList =
        listCategoriesAPIResponse?.data?.categories ?? [];
      let categoriesObjData: any = {};
      parentCategoriesList.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.translations[0]?.name,
            categoryCode: item?.translations[0]?.categoryCode,
          },
        };
      });

      const categoriesList = listCategoryByCodeResponse?.data?.categories ?? [];
      const children = categoriesList[0]?.children?.map((item) => {
        return {
          id: item?.id,
          categoryName: categoriesObjData[item?.id]?.categoryName,
          categoryCode: categoriesObjData[item?.id]?.categoryCode,
        };
      });
      const subCategoriesList = children?.map((subCategory) => {
        return {
          label: subCategory.categoryName,
          value: subCategory.categoryCode,
        };
      });
      setSubCategariesOptions(subCategoriesList);
    }
  }, [listCategoryByCodeResponse]);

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
