import { useNavigation } from '@react-navigation/native';
import { UploadToS3 } from '@zonofi/common';
import {
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  getSelectedCfaWithDivisions,
  getWorkspaceId,
  ISelectedCfaWithDivisions,
  showToast,
  useAppSelector,
  usePostProductDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import { Encoding, ZONOAPPROUTES } from '../constants';
import { UploadFileToBotApi } from '../helpers';
import {
  AddProductCategory,
  AddProductScreenEnum,
  useAddProductContext,
} from './add-product-context';
import { IDivisionCFA, ProductAssetSubTypeEnum } from '../types';

const defaultProductVariant = {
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
  ean: '',
  erpId: '',
  erpUOM: '',
  erpPriceUOM: '',
  quantity: 0,
  assets: [],
};

const assetPayloadSample = [
  {
    fileName: 'mix_dal.png',
    mimeType: 'image/png',
    sequence: 2,
    type: 'IMAGE',
    subType: '',
    isArchive: 1,
  },
];

const defaultProductBody = {
  parentSku: '',
  name: '',
  productVariants: defaultProductVariant,
  customFields: {},
  productAttributes: [
    {
      baseUom: '',
      packSize: 1,
    },
  ],
  categories: [],
  divisionCFACodes: [],
  // divisionCFACodes: [
  //   {
  //     divisionCode: 'Division 69',
  //   },
  // ],
};

export const useAddProductAction = () => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, customerId, sellerWorkspaceId } = channel || {};
  const selectedCfaWithDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const {
    images,
    product,
    setProduct,
    currentScreen,
    onPushScreen,
    setIsLoading,
    resetFormData,
  } = useAddProductContext();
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
    console.log('add Product => ', 'error');
    setIsLoading(false);
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: 'Parsing Failed',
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
  const getDivisionCfaCodes = (
    cfaWithDivision: ISelectedCfaWithDivisions[]
  ) => {
    const divisionCfaCodes: IDivisionCFA[] =
      cfaWithDivision?.flatMap((item) =>
        item.division.map((div) => ({
          cfaCode: item?.fulfillmentLocationCode,
          divisionCode: div?.code,
          isActive: true,
        }))
      ) || [];

    return divisionCfaCodes;
  };
  const activity = {
    type: 'upload',
    intent: 'productImage',
    conversation: { id: uuidv4() },
    channelId: channelId,
    inviteId: customerId,
    workspaceId: sellerWorkspaceId,
    text: 'productImage',
    isParse: true,
  };

  const testActivity = {
    type: 'upload',
    intent: 'productImage',
    conversation: { id: uuidv4() },
    channelId: '2620b203-b473-4ef2-8021-79da276f2d8c',
    inviteId: '69e93da3-8d58-40b8-a740-f864c0d8764e',
    workspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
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
      testActivity,
      onParseSuccess,
      onParseError
    );
  };

  const uploadFilesToS3 = async () => {
    let errorOccured = false;

    const uploadPromises = images.map(async (item, index) => {
      const presignedUrlRes = await uploadDocument({
        workspaceId: sellerWorkspaceId || workspaceId,
        documentType: 'products',
        mimeType: item?.type,
        subType:
          index === 0
            ? ProductAssetSubTypeEnum.FEATURED
            : ProductAssetSubTypeEnum.GALLERY,
        // path: 'filename.jpg'
        entityId: item?.path?.split('/')?.at(-1)?.split('.')?.[0],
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
          message: 'Failed to upload file(s)',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  React.useEffect(() => {
    if (createProductResponse.isSuccess) {
      setIsLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          type: ErrorVariants.SUCCESS,
          message: 'Product created Successfully',
          responseStatus: 'Success!',
        })
      );
      resetFormData();
      navigation.navigate(ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN);
    }
    if (createProductResponse.isError) {
      resetFormData();
      setIsLoading(false);
      navigation.navigate(ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN);
      dispatch(
        showToast({
          canDisplay: true,
          type: ErrorVariants.DANGER,
          message: 'Product failed to create',
          responseStatus: 'Error!',
        })
      );
    }
  }, [createProductResponse]);

  const onButtonPress = () => {
    if (currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && images.length) {
      parseImage();
      return;
    }

    if (
      currentScreen === AddProductScreenEnum.PRODUCT_INFO ||
      currentScreen === AddProductScreenEnum.OTHER_DETAILS
    ) {
      onPushScreen(AddProductScreenEnum.PREVIEW_SCREEN);
      return;
    }

    if (currentScreen === AddProductScreenEnum.PREVIEW_SCREEN) {
      setIsLoading(true);
      defaultProductVariant.sku = product.sku;
      defaultProductVariant.price = Number(product.price || 0) * 100;
      defaultProductVariant.name = product.title;
      defaultProductVariant.shortName = product.title;
      defaultProductVariant.shortDescription = product.description;
      defaultProductVariant.MRP = Number(product.price || 0) * 100;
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
        fileName: getFileName(img?.path, img?.type),
        mimeType: img.type,
        sequence: index + 1,
        type: 'IMAGE',
        subType:
          index === 0
            ? ProductAssetSubTypeEnum.FEATURED
            : ProductAssetSubTypeEnum.GALLERY,
        isArchive: 0,
        isNewAsset: 1,
      }));

      defaultProductBody.parentSku = product.sku;
      defaultProductBody.name = product.title;
      const categoryPayload = getCategoryPayload(product.category);
      const divisionCFACodesPayload = getDivisionCfaCodes(
        selectedCfaWithDivisions
      );

      defaultProductBody.categories = categoryPayload;
      defaultProductBody.divisionCFACodes = divisionCFACodesPayload;

      uploadFilesToS3()
        .then(() => {
          console.log('s3 response');
          createProduct({
            // workspaceId: sellerWorkspaceId || '',
            workspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
            body: {
              ...defaultProductBody,
              productVariants: [defaultProductVariant],
            },
          });
        })
        .catch((e) => {
          console.log('uploadFilesToS3 error  => ', e);
        });
      return;
    }
  };
  return { onButtonPress };
};

/*
 if file is 'jpg' and mime type is 'jpeg'
 then fileName with extension should be 'file_name.jpeg'
*/
const getFileName = (filePath: string, mimeType: string) => {
  const fileNameWithExt = filePath.split('/').at(-1);
  const ext = fileNameWithExt?.split('.')?.[1];
  const fileName = fileNameWithExt?.split('.')?.[0];
  if (ext === 'jpg' && mimeType.split('/')?.[1] === 'jpeg') {
    return `${fileName}.jpeg`;
  }
  return fileNameWithExt;
};
