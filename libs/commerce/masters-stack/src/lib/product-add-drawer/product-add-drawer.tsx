import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveDrawer,
  AvatarNameStatus,
  ErrorVariants,
  LoadingSpinner,
  ThemeContext,
  WarningModal,
  colors,
} from '@zonofi/shared';
import {
  Location,
  Product,
  ProductFormDetails,
  ProductVariantList,
  dispatch,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { Checkbox, MenuItem, SelectChangeEvent } from '@mui/material';
import dayjs from 'dayjs';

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
}

export const ProductAddDrawer: React.FC<ProductAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getProducts,
  productDetailsResponse,
  productDetailsResponseIsLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const taxOptions = useMemo(() => {
    return [
      {
        label: 'GST-28',
        value: 'GST-28',
      },
      {
        label: 'GST-12',
        value: 'GST-12',
      },
      {
        label: 'GST-5',
        value: 'GST-5',
      },
      {
        label: 'GST-18',
        value: 'GST-18',
      },
      {
        label: 'GST-0',
        value: 'GST-0',
      },
    ];
  }, []);

  const expiryBeforeAfterOptions = useMemo(() => {
    return [
      {
        label: 'Before',
        value: 'Before',
      },
      {
        label: 'After',
        value: 'After',
      },
    ];
  }, []);

  const periodOptions = useMemo(() => {
    return [
      {
        label: '1 Months',
        value: '1 Months',
      },
      {
        label: '2 Months',
        value: '2 Months',
      },
      {
        label: '3 Months',
        value: '3 Months',
      },
      {
        label: '6 Months',
        value: '6 Months',
      },
      {
        label: '9 Months',
        value: '9 Months',
      },
      {
        label: '12 Months',
        value: '12 Months',
      },
      {
        label: '15 Months',
        value: '15 Months',
      },
      {
        label: '18 Months',
        value: '18 Months',
      },
    ];
  }, []);

  const qtyMultiplierOptions = useMemo(() => {
    let newArray = [];
    for (let i = 1; i <= 20; i++) {
      newArray.push({
        label: i.toString(),
        value: i.toString(),
      });
    }
    return newArray;
  }, []);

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
      uom: '',
      packSize: '',
      boxQty: '',
      currentStock: '',
      cfaInventory: '',
      sales: '',
      inventoryDays: '',
      sortOrder: '',
      minOrderQty: '',
      maxOrderQty: '',
      qtyMultiplier: '',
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
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [cfaSearchKey, setCfaSearchKey] = useState('');
  const onCfaSearch = (searchedKey: string) => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchedKey,
    });
  };

  const renderSelectedCfas = useMemo(() => {
    if (productDetails?.division?.value === '') {
      return (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 16,
              ...theme.fontConfig.regular,
            }}
          >
            Select a Division First
          </span>
        </div>
      );
    }
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: 20,
        }}
      >
        {productDetails?.cfas?.map((cfa) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <AvatarNameStatus
                companyName={cfa?.supplierName}
                onClick={() => {}}
                profilePic={''}
                textOverflowLimit={40}
                status={cfa?.fulfillmentLocationCode}
                isHyperLink={false}
                rootStyle={{
                  marginTop: 10,
                  marginBottom: 10,
                  display: 'flex',
                }}
              />
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: theme.status.success,
                  fontSize: 14,
                  display: 'flex',
                }}
              >
                Added
                <Icon
                  name="delete"
                  type="antdesign"
                  size={14}
                  style={{ marginLeft: 4 }}
                  color={colors.persianRed.color}
                />
              </span>
            </div>
          );
        })}
      </div>
    );
  }, [productDetails?.cfas, productDetails?.division, productDetails]);

  const renderCfaSearch = () => {
    if (productDetails?.division?.value === '') {
      return null;
    }
    return (
      <div
        style={{
          height: 35,
          borderBottomColor: '#00000029',
          borderBottomWidth: 1,
          borderBottomStyle: 'solid',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          position: 'relative',
          paddingTop: 10,
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 5,
        }}
      >
        <input
          type="text"
          placeholder="Add atleast one CFA to this product"
          onChange={(e) => {
            onCfaSearch(e.target.value);
            setCfaSearchKey(e.target.value);
          }}
          value={cfaSearchKey}
          style={{
            width: '100%',
            border: 'none',
            fontSize: 15,
            ...theme.fontConfig.regular,
          }}
        />
        {cfaSearchKey ? (
          <Icon
            type={'antdesign'}
            name={'close'}
            color={theme.text.primary}
            size={20}
            style={{ marginRight: 5 }}
            onPress={() => {
              setCfaSearchKey('');
            }}
          />
        ) : null}
        <Icon
          type={'feather'}
          name={'search'}
          size={20}
          style={{ marginRight: 10 }}
          color={colors.gray.primary}
        />
        <div
          style={{
            display: isEmpty(cfaSearchKey) ? 'none' : 'block',
            flex: 1,
            position: 'absolute',
            top: '100%',
            border: '1px solid #C9CCD680',
            borderRadius: 4,
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            height: '35vh',
            width: '90%',
            backgroundColor: colors.white.color,
            overflowY: 'auto',
            zIndex: 1,
          }}
        >
          {cfaSearchAPIResponse?.isLoading ? (
            <LoadingSpinner
              size={'small'}
              containerStyle={{ flex: 1, height: '100%' }}
            />
          ) : (
            cfaSearchAPIResponse?.data?.cfas?.map((cfa) => {
              return (
                <div
                  key={cfa?.id}
                  onClick={() => onSelectCfa(cfa)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 10,
                    paddingLeft: 15,
                    paddingRight: 15,
                  }}
                >
                  <AvatarNameStatus
                    companyName={cfa?.supplierName}
                    onClick={() => {}}
                    profilePic={''}
                    textOverflowLimit={40}
                    status={cfa?.fulfillmentLocationCode}
                    isHyperLink={false}
                  />
                  <div>
                    {productDetails?.cfas?.filter(
                      (selectedCfa) => selectedCfa?.id === cfa?.id
                    )?.length !== 0 ? (
                      <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: theme.status.success,
                          fontSize: 14,
                          display: 'flex',
                        }}
                      >
                        Added
                        <Icon
                          name="delete"
                          type="antdesign"
                          size={14}
                          style={{ marginLeft: 4 }}
                          color={colors.persianRed.color}
                        />
                      </span>
                    ) : (
                      <span
                        onClick={() => onSelectCfa(cfa)}
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: '#33A7E8',
                          cursor: 'pointer',
                          fontSize: 14,
                        }}
                      >
                        + Add
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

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

  const onSave = () => {
    let divisionCFACodes: any[] = [];

    const oldProductDetails = productDetailsResponse[0]?.productVariants[0];

    if (
      oldProductDetails?.division?.[0]?.divisionCode !==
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
      oldProductDetails?.division?.[0]?.divisionCode ===
      productDetails?.division?.value
    ) {
    }

    let productVariant: ProductVariantList = {
      name: productDetails?.title,
      sku: productDetails?.sku,
      sortOrder: 0,
      shortName: productDetails?.title,
      shortDescription: productDetails?.description,
      taxCategoryCode: productDetails?.tax?.value,
      hsnCode: productDetails?.hsn,
      baseUom: productDetails?.uom,
      packSize: Number(productDetails?.packSize),
      minOrderQty: Number(productDetails?.minOrderQty),
      maxOrderQty: Number(productDetails?.maxOrderQty),
      qtyMultiplier: Number(productDetails?.qtyMultiplier),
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
        ? dayjs(productDetails?.expiryDate).format('YYYY-MM-DD')
        : '',
      manufacturingDate: productDetails?.manufacturingDate
        ? dayjs(productDetails?.manufacturingDate).format('YYYY-MM-DD')
        : '',
      bestBeforeOrAfter: productDetails?.expiryBeforeAfter?.value,
      bestAfter: productDetails?.period?.value,
      ean: productDetails?.erpEAN?.toString() || '',
      erpId: productDetails?.erpId || '',
      erpUOM: productDetails?.erpUOM || '',
      erpPriceUOM: productDetails?.erpPriceUOM || '',
    };
    if (productDetails?.id !== 0) {
      productVariant = {
        ...productVariant,
        id: productDetails?.id,
        productId: productDetails?.productId,
        productVariantId: productDetails?.productVariantId,
      };
    }
    createProduct({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        parentSku: productDetails?.sku,
        name: productDetails?.title,
        productVariants: [productVariant],
        divisionCFACodes: divisionCFACodes,
        customFields: {},
        productAttributes: [
          {
            baseUom: productDetails?.uom ?? '0',
            packSize: Number(productDetails?.packSize),
          },
        ],
      },
    });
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

  const onChangeDropdown = (e: SelectChangeEvent<string>, name: string) => {
    //@ts-ignore
    const selectedDropdownOptions = dropdownOptions[name];
    let selectedOption = {
      label: '',
      value: '',
    };

    selectedDropdownOptions?.forEach(
      (option: { value: string; label: string }) => {
        if (option?.value === e.target.value) {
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
          return division?.code === selectedOption?.value;
        }
      )[0];

      if (selectedDivision && selectedDivision?.headDivision) {
        //@ts-ignore
        setHeadDivisionOptions((prevState) => {
          return [
            ...prevState,
            {
              label: selectedDivision?.headDivision?.name,
              value: selectedDivision?.headDivision?.code,
            },
          ];
        });
        setProductDetails((prevState) => {
          return {
            ...prevState,
            headDivision: {
              label:
                selectedDivision?.headDivision?.name ??
                prevState?.headDivision?.label,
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

  const onSelectCfa = (selectedCfa: Location) => {
    setFormEdited(true);
    setProductDetails((prevState) => {
      if (prevState?.cfas?.length) {
        const exists = prevState?.cfas?.filter(
          (cfa) => cfa?.id === selectedCfa?.id
        );
        if (exists?.length === 0) {
          return {
            ...prevState,
            cfas: [...prevState?.cfas, selectedCfa],
          };
        } else {
          return prevState;
        }
      } else {
        return {
          ...prevState,
          cfas: [selectedCfa],
        };
      }
    });
  };

  const onOpenHeadDivisionDropdown = () => {
    listHeadDivisionAPI(selectedPrincipal.sellerId);
  };

  const onOpenDivisionDropdown = () => {
    if (productDetails?.headDivision?.value) {
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
        headDivisionCode: productDetails?.headDivision?.value ?? '',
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
    qtyMultiplier: qtyMultiplierOptions,
  };

  const drawerConfig = useAppSelector(getConfigByDrawerKey('ProductDrawer'));

  const { tabs } = useDrawer({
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
    },
    onChangeDropdown: onChangeDropdown,
    onChangeDate: onChangeDate,
    customSectionComponent: {
      cfa: (
        <>
          {renderCfaSearch()}
          {renderSelectedCfas}
        </>
      ),
    },
    dropdownLoading: {
      headDivision: listHeadDivisionAPIResponse?.isLoading,
      division: listDivisionAPIResponse?.isLoading,
    },
    disabledInputs: {
      title: productDetails?.id ? true : false,
      sku: productDetails?.id ? true : false,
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
          value: '',
          label: '',
        },
        collection: '',
        pts: (details?.price / 100).toFixed(2),
        ptr: details?.PTR ? (details?.PTR / 100).toFixed(2) : '',
        mrp: (details?.MRP / 100).toFixed(2),
        tax: {
          value: details?.taxCategory?.name,
          label: details?.taxCategory?.name,
        },
        uom: details?.baseUom?.toString() ?? '',
        packSize: details?.packSize?.toString(),
        boxQty: '',
        currentStock: details?.stock?.toString() ?? '',
        cfaInventory: '',
        sales: details?.sales?.toString() ?? '',
        inventoryDays: '',
        sortOrder: details?.sortOrder?.toString(),
        minOrderQty: details?.minOrderQty?.toString(),
        maxOrderQty: details?.maxOrderQty?.toString(),
        qtyMultiplier: details?.qtyMultiplier?.toString(),
        conditions: details?.condition,
        zins: false,
        shelfLife: details?.minRemShelfLife?.toString() ?? '',
        grossWeight: details?.grossWeight?.toString(),
        netWeight: details?.netWeight?.toString(),
        volume: details?.volume?.toString(),
        cfas: details?.cfas?.map((cfa) => {
          return {
            fulfillmentLocationCode: cfa?.fulfillmentLocationCode,
            supplierName: cfa?.supplierName,
            divisionData: [],
            id: cfa?.id,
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
        }),
        manufacturingDate: details?.manufacturingDate,
        expiryDate: details?.expiryDate,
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
        erpId: '',
        erpPriceUOM: '',
        erpUOM: '',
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
        onSubmit={onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Product"
      />
      <WarningModal
        show={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        title={
          productDetails?.id
            ? 'Product Update Failed!'
            : 'Product Creation Failed!'
        }
        description={errorModal.message}
        btnLeftText={'Discard'}
        btnLeftOnClick={() => {
          setErrorModal({
            show: false,
            message: '',
          });
          onCloseAddProductDrawer(false);
          setFormEdited(false);
        }}
        btnRightText={'Continue Editing'}
        btnRightOnClick={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
      />
    </div>
  );
};
