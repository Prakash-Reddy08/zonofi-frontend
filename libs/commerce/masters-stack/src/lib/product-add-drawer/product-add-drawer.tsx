import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveDrawer,
  Environment,
  ErrorVariants,
  LoadingSpinner,
  Modal,
  ThemeContext,
  WarningModal,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import {
  Product,
  ProductFormDetails,
  ProductVariantList,
  dispatch,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const detailsInitialState = useMemo(() => {
    return {
      id: 0,
      productId: 0,
      productVariantId: 0,
      title: '',
      sku: '',
      description: '',
      upc: '',
      hsn: '',
      division: '',
      collection: '',
      pts: '',
      ptr: '',
      mrp: '',
      tax: '',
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
      expiry: '',
      conditions: '',
      zins: false,
      shelfLife: '',
      grossWeight: '',
      netWeight: '',
      volume: '',
      cfas: [],
    };
  }, []);
  const [productDetails, setProductDetails] =
    useState<ProductFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const onCfaSearch = (searchedKey: string) => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchedKey,
    });
  };

  const renderCfas = useMemo(() => {
    return (
      <div>
        {productDetails?.cfas?.map((cfa) => {
          return (
            <div>
              {cfa?.supplierName}
              <div>{cfa?.cfaCode}</div>
            </div>
          );
        })}
      </div>
    );
  }, [productDetails?.cfas]);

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
    let productVariant: ProductVariantList = {
      name: productDetails?.title,
      sku: productDetails?.sku,
      sortOrder: 0,
      shortName: productDetails?.title,
      shortDescription: productDetails?.description,
      taxCategoryId: Number(productDetails?.tax),
      ean: '',
      hsnCode: productDetails?.hsn,
      baseUom: productDetails?.uom,
      packSize: Number(productDetails?.packSize),
      minOrderQty: Number(productDetails?.minOrderQty),
      maxOrderQty: Number(productDetails?.maxOrderQty),
      qtyMultiplier: Number(productDetails?.qtyMultiplier),
      grossWeight: Number(productDetails?.grossWeight),
      netWeight: Number(productDetails?.netWeight),
      volume: Number(productDetails?.volume),
      warrentyInformation: '',
      condition: '',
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

  const drawerConfig = useAppSelector(getConfigByDrawerKey('ProductDrawer'));

  const drawer = useDrawer({
    drawerConfig,
    onChange,
    formDetails: productDetails,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
    dropdownOptions: {},
    customSectionComponent: {
      cfa: (
        <>
          <div
            style={{
              height: 50,
              borderBottomColor: '#00000029',
              borderBottomWidth: 1,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              paddingTop: 10,
              paddingBottom: 10,
              paddingLeft: 20,
              paddingRight: 20,
            }}
          >
            {/* <TextInput
              style={{ width: '100%' }}
              placeholder="Add atleast one CFA to this product"
              placeholderTextColor={'#707D92'}
              onChangeText={(txt) => {
                console.log(txt);
                onCfaSearch(txt);
              }}
            /> */}
            <input
              type="text"
              placeholder="Add atleast one CFA to this product"
              onChange={(e) => {
                console.log(e.target.value);
                onCfaSearch(e.target.value);
              }}
              style={{
                width: '100%',
                border: 'none',
                fontSize: 15,
                ...theme.fontConfig.regular,
              }}
            />
            <Icon
              type={'feather'}
              name={'search'}
              size={20}
              style={{ marginRight: 10 }}
              color={colors.gray.primary}
            />
          </div>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              padding: 20,
            }}
          >
            {renderCfas}
          </div>
        </>
      ),
    },
  });

  useEffect(() => {
    if (productDetailsResponse?.length) {
      const details = productDetailsResponse[0]?.productVariants[0];
      setProductDetails({
        id: details?.id,
        productId: details?.productId,
        productVariantId: details?.productVariantId,
        title: details?.name,
        sku: details?.sku,
        description: details?.shortDescription ?? '',
        upc: details?.upcCode?.toString() ?? '',
        hsn: details?.hsnCode?.toString() ?? '',
        division: '',
        collection: '',
        pts: (details?.price / 100).toFixed(2),
        ptr: details?.PTR ? (details?.PTR / 100).toFixed(2) : '',
        mrp: (details?.MRP / 100).toFixed(2),
        tax: details?.taxCategory?.name?.toString(),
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
        expiry: '',
        conditions: details?.condition,
        zins: false,
        shelfLife: details?.minRemShelfLife?.toString() ?? '',
        grossWeight: details?.grossWeight?.toString(),
        netWeight: details?.netWeight?.toString(),
        volume: details?.volume?.toString(),
        cfas: details?.cfas,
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

  //   useEffect(() => {
  //     if (cfaSearchAPIResponse?.isSuccess) {
  //       console.log('cfaSearchAPIResponse?.data: ', cfaSearchAPIResponse?.data);
  //     }
  //   }, [cfaSearchAPIResponse]);

  console.log('cfaSearchAPIResponse: ', cfaSearchAPIResponse);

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
        isBtnDisabled={false}
        onSubmit={onSave}
        tabs={drawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Product"
      />
      <Modal
        open={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        modalContent={
          <WarningModal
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
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </div>
  );
};
