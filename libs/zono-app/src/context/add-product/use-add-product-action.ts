import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { UploadToS3 } from '@zonofi/common';
import {
  CreateProductRequest,
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ProductVariants,
  showToast,
  useAppSelector,
  usePostProductDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import { ZONOAPPROUTES } from '../../constants';
import { UploadFileToBotApi } from '../../helpers';
import { Encoding, ProductAssetSubTypeEnum } from '../../types';
import {
  AddProductCategory,
  AddProductScreenEnum,
  IAddProduct,
  useAddProductContext,
} from './add-product-context';
import { getFilePathWithExt, getValidateProductPayload } from './helper';
import { SellerActionStackParamList } from '../../navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

const defaultProductVariant: ProductVariants = {
  name: '',
  sku: '0',
  sortOrder: 0,
  shortName: '',
  shortDescription: '',
  taxCategoryCode: '',
  hsnCode: '',
  baseUom: '',
  packSize: 1,
  minOrderQty: 1,
  maxOrderQty: 1,
  qtyMultiplier: 1,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  warrentyInformation: '',
  condition: '',
  facets: [],
  MRP: 0,
  PTR: 0,
  price: 5000,
  upcCode: '',
  stock: 0,
  ZINS: false,
  listPrice: 0,
  sales: 0,
  minRemShelfLife: 0,
  expiryDate: '',
  manufacturingDate: '',
  bestBeforeOrAfter: '',
  bestAfter: '',
  quantity: 0,
  assets: [],
  id: 0,
};

const defaultProductBody: CreateProductRequest = {
  parentSku: '',
  name: '',
  productVariants: [defaultProductVariant],
  customFields: {},
  productAttributes: [
    {
      baseUom: '',
      packSize: 1,
    },
  ],
  categories: [],
  divisionCFACodes: [],
  id: 0,
};

export const useAddProductAction = () => {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<SellerActionStackParamList, 'AddProductScreen'>
    >();
  const { params } =
    useRoute<RouteProp<SellerActionStackParamList, 'AddProductScreen'>>();
  const isProductDetail = React.useMemo(() => Boolean(params?.id), [params]);
  const isPriceListFlow = React.useMemo(
    () => !!params?.isForCurrentCustomer,
    [params]
  );
  const isCampaignFlow = React.useMemo(
    () => !!params?.isCampaignFlow,
    [params]
  );

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, customerId, sellerWorkspaceId } = channel || {};
  const {
    images,
    product,
    setProduct,
    currentScreen,
    onPushScreen,
    setIsLoading,
    resetFormData,
    selectedCfaWithMOQ,
    selectedDivision,
    setIsRefetchProductDetail,
  } = useAddProductContext();
  const imagesToUpload = images.filter((img) => img.isNew);

  //api
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [createProduct, createProductResponse] =
    usePostProductDetailsMutation();
  const onParseSuccess = (res: any) => {
    setIsLoading(false);
    setProduct((prev) => ({
      ...prev,
      title: res?.title || prev.title,
      description: res?.description || prev.description,
      sku: res.title
        ? res?.title.slice(0, 4) + Math.floor(Math.random() * 1e6).toString()
        : Math.floor(Math.random() * 1e10).toString(),
    }));
    onPushScreen(AddProductScreenEnum.PRODUCT_INFO);
  };

  const onParseError = () => {
    setIsLoading(false);
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.PARSING_FAILED,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
    onPushScreen(AddProductScreenEnum.PRODUCT_INFO);
  };
  const getCategoryPayload = (category: AddProductCategory[]) => {
    return category.map((item) => {
      const categoryNameArray = item.categoryHeirarchy?.split('-') || [];

      return categoryNameArray
        .reverse()
        .reduce((categoryMap, currentName, index) => {
          if (index === 0) {
            categoryMap = {
              category: currentName,
            };
          } else {
            categoryMap = {
              category: currentName,
              subCategory: { ...categoryMap },
            };
          }
          return categoryMap;
        }, {});
    });
  };

  const activity = {
    type: 'upload',
    intent: 'productImage',
    conversation: { id: uuidv4() },
    channelId: channelId,
    // channelId: '2620b203-b473-4ef2-8021-79da276f2d8c',
    inviteId: customerId || selectedPrincipal?.inviteId,
    // inviteId: '69e93da3-8d58-40b8-a740-f864c0d8764e',
    workspaceId:
      sellerWorkspaceId ||
      selectedPrincipal?.principalWorkspaceId ||
      workspaceId,
    // workspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
    text: 'productImage',
    isParse: true,
  };

  const parseImage = async () => {
    setIsLoading(true);
    const mainImage = images?.[0];
    const file = {
      fileSource: mainImage?.path,
      contentType: mainImage?.type,
    };
    console.log('file => ', file);
    // console.log('activity => ', activity);
    await UploadFileToBotApi(
      sellerWorkspaceId || workspaceId,
      file,
      activity,
      onParseSuccess,
      onParseError
    );
  };

  const uploadFilesToS3 = async () => {
    let errorOccured = false;
    const uploadPromises = imagesToUpload.map(async (item, index) => {
      const presignedUrlRes = await uploadDocument({
        workspaceId: sellerWorkspaceId || workspaceId,
        documentType: 'products',
        mimeType: item?.type,
        // path: 'filename.jpg'
        entityId: (item?.name || item?.path)
          ?.split('/')
          ?.at(-1)
          ?.split('.')?.[0],
      })
        .unwrap()
        .catch((e) => {
          setIsLoading(false);
          console.log('error ', e);
          errorOccured = true;
        });

      if (presignedUrlRes?.presignedUrl) {
        try {
          const file = await ReactNativeBlobUtil.fs.readFile(
            item.path,
            Encoding.BASE_64
          );

          await UploadToS3(presignedUrlRes?.presignedUrl, {
            uri: file as any,
            type: item?.type,
          });
        } catch (e) {
          errorOccured = true;
        }
      }
    });

    await Promise.all(uploadPromises).catch((e) => {
      setIsLoading(false);
      errorOccured = true;
      console.log('errror => ', e);
    });

    if (errorOccured) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.FAILED_TO_UPLOAD,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  /* 
  Function to show error toast
  */
  const showErrorToast = (errors: string[]) => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: errors.join('\n'),
        canDisplay: true,
        responseStatus: 'error',
      })
    );
  };

  React.useEffect(() => {
    if (createProductResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          type: ErrorVariants.SUCCESS,
          message: Strings.PRODUCT_X_SUCCESS.replace(
            'X',
            isProductDetail ? Strings.UPDATE : Strings.CREATE
          ),
          responseStatus: 'Success!',
        })
      );
      setTimeout(() => {
        setIsLoading(false);
        if (isProductDetail) {
          setIsRefetchProductDetail(true);
        } else {
          resetFormData();
          if (isCampaignFlow) {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
              screen: ZONOAPPROUTES.SELECT_PRODUCT_SCREEN,
              params: {
                doReload: true,
              },
            });
          } else {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
              screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
              params: { isHideAddToCartOrOrder: true },
            });
          }
        }
      }, 2000);
    }
    if (createProductResponse.isError) {
      setTimeout(() => {
        if (isProductDetail) {
          setIsLoading(false);
        } else {
          setIsLoading(false);
          resetFormData();
          if (isCampaignFlow) {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
              screen: ZONOAPPROUTES.SELECT_PRODUCT_SCREEN,
              params: {
                doReload: true,
              },
            });
          } else {
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
              screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
            });
          }
        }
      }, 2000);
      dispatch(
        showToast({
          canDisplay: true,
          type: ErrorVariants.DANGER,
          message: Strings.PRODUCT_X_FAIL.replace(
            'X',
            isProductDetail ? Strings.UPDATE : Strings.CREATE
          ),
          responseStatus: 'Error!',
        })
      );
    }
  }, [isCampaignFlow, isProductDetail, createProductResponse]);

  const uploadScreenButtonPress = () => {
    if (!images.length) {
      showErrorToast([
        Strings.ATLEAST_ONE_PRODUCT_IMAGE_REQUIRED.replace(
          'X',
          isProductDetail ? Strings.UPDATE : Strings.CREATE
        ),
      ]);
      return;
    }
    if (isProductDetail) {
      addProductCreateHandle();
    } else if (isPriceListFlow) {
      parseImage();
    } else {
      onPushScreen(AddProductScreenEnum.PRODUCT_INFO);
    }
  };

  const productInfoScreenButtonPress = () => {
    // validate product form input errors
    const validationErrors = getValidateProductPayload(product, [
      ...(isPriceListFlow ? ['category' as keyof IAddProduct] : []),
    ]);

    if (validationErrors.length) {
      showErrorToast(validationErrors);
    } else {
      if (isProductDetail) {
        addProductCreateHandle();
      } else {
        onPushScreen(AddProductScreenEnum.PREVIEW_SCREEN);
      }
    }
  };

  const addProductCreateHandle = () => {
    setIsLoading(true);

    if (isProductDetail) {
      defaultProductVariant.id = Number(product?.pvId);
      defaultProductBody.id = Number(product?.id);
    }

    defaultProductVariant.sku = product.sku;
    defaultProductVariant.price = i18nService.convertToMajorCurrency(
      Number(product.price) ?? 0
    );

    defaultProductVariant.name = product.title;
    defaultProductVariant.shortName = product.title;
    defaultProductVariant.shortDescription = product.description;
    defaultProductVariant.MRP = i18nService.convertToMajorCurrency(
      Number(product.price || 0)
    );
    defaultProductVariant.PTR = product.ptr
      ? i18nService.convertToMajorCurrency(Number(product.ptr))
      : i18nService.convertToMajorCurrency(Number(product.price || 0));
    defaultProductVariant.minOrderQty = product.minOrderQty
      ? Number(product.minOrderQty)
      : 1;
    defaultProductVariant.maxOrderQty = product.maxOrderQty
      ? Number(product.maxOrderQty)
      : 10;
    defaultProductVariant.packSize = product.packSize
      ? Number(product.packSize)
      : 1;
    defaultProductVariant.qtyMultiplier = product.qtyMultiplier
      ? Number(product.qtyMultiplier)
      : 1;

    // Todo
    defaultProductVariant.assets = images.map((img, index) => ({
      fileName: img?.name || getFilePathWithExt(img.path, img.type),
      mimeType: img?.type,
      sequence: index + 1,
      type: 'IMAGE',
      subType:
        index === 0
          ? ProductAssetSubTypeEnum.FEATURED
          : ProductAssetSubTypeEnum.GALLERY,
      isArchive: img?.isArchive ? 1 : 0,
      isNewAsset: img?.isNew ? 1 : 0,
    }));

    defaultProductBody.parentSku = product.sku;
    defaultProductBody.name = product.title;
    defaultProductBody.productAttributes[0].packSize = product.packSize
      ? Number(product.packSize)
      : 1;
    const categoryPayload = getCategoryPayload(product.category);
    defaultProductBody.categories = categoryPayload;
    defaultProductBody.divisionCFACodes = selectedCfaWithMOQ.map((item) => ({
      cfaCode: item?.cfaCode,
      divisionCode: selectedDivision?.code || selectedDivision?.division?.code,
      minOrderQty: Number(item?.moq || 1),
      isActive: true,
    }));
    if (imagesToUpload.length) {
      uploadFilesToS3()
        .then(() => {
          console.log('s3 response');
          createProduct({
            workspaceId: sellerWorkspaceId || workspaceId || '',
            body: {
              ...defaultProductBody,
              productVariants: [defaultProductVariant],
            },
          });
        })
        .catch((e) => {
          console.log('uploadFilesToS3 error  => ', e);
        });
    } else {
      createProduct({
        workspaceId: sellerWorkspaceId || workspaceId || '',
        body: {
          ...defaultProductBody,
          productVariants: [defaultProductVariant],
        },
      });
    }
    return;
  };

  const previewScreenButtonPress = () => {
    addProductCreateHandle();
  };

  const otherDetailsScreenButtonPress = () => {
    if (isProductDetail) {
      onPushScreen(AddProductScreenEnum.PRODUCT_INFO);
    } else {
      onPushScreen(AddProductScreenEnum.PREVIEW_SCREEN);
    }
  };

  const onButtonPress = () => {
    switch (currentScreen) {
      case AddProductScreenEnum.UPLOAD_MEDIA:
        uploadScreenButtonPress();
        return;
      case AddProductScreenEnum.PRODUCT_INFO:
        productInfoScreenButtonPress();
        return;
      case AddProductScreenEnum.OTHER_DETAILS:
        otherDetailsScreenButtonPress();
        return;
      case AddProductScreenEnum.PREVIEW_SCREEN:
        previewScreenButtonPress();
        return;
      default:
        return;
    }
  };
  const getFooterButtonTitle = () => {
    switch (currentScreen) {
      case AddProductScreenEnum.UPLOAD_MEDIA:
        if (isProductDetail) {
          return 'Update Product';
        }
        return Strings.NEXT;
      case AddProductScreenEnum.PRODUCT_INFO:
        if (isProductDetail) {
          return 'Update Product';
        }
        return Strings.PREVIEW;
      case AddProductScreenEnum.OTHER_DETAILS:
        return Strings.PREVIEW;
      case AddProductScreenEnum.PREVIEW_SCREEN:
        if (isProductDetail) {
          return 'Handle Case Product Detail';
        }
        return Strings.ADD_PRODUCTS.slice(0, -1);
      default:
        return 'Invalid Case';
    }
  };
  return { onButtonPress, getFooterButtonTitle };
};
