import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { DocumentMimeTypes } from '@zonofi/seller-rtk-store';
import {
  AddProductGroupModalRef,
  AddProductScreenEnum,
  checkPhotoPermission,
  colors,
  globalStyles,
  ListShimmerLoader,
  Strings,
  Text,
  TopHeader,
  UploadFile,
  useAddProductContext,
  useGetIsUserPermitted,
  useUpdateAddProductInfo,
} from '@zonofi/zono-app';
import React from 'react';
import { BackHandler, ScrollView, TouchableOpacity, View } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { AddProductGroupModal } from './add-product-group-modal';
import { Footer } from './footer';
import { Header } from './header';
import { ImageUploadSection } from './image-upload-section';
import { OtherDetailsSection } from './other-details-section';
import { ProductEditForm } from './product-edit-form';
import { ProductPreviewSection } from './product-preview-section';
import { PhotoProps } from './type';
import { StatusBar } from 'react-native';
import { ProductInfoTabBar } from './product-info-tab-bar';

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation, route }) => {
  const { setImages } = useAddProductContext();
  const [selectedImgId, setSelectedImgId] = React.useState<number | null>(null);
  const [cropImgs, setCropImgs] = React.useState<UploadFile[]>([]);
  const [galleryImgs, setGallerImgs] = React.useState<PhotoProps[]>([
    {
      id: uuidv4(),
      type: '',
      path: '',
      isEmpty: true,
    },
  ]);
  const [isCropImgsAppend, setIsCropImgsAppend] = React.useState<boolean>(true);
  const addProductGroupModalRef = React.useRef<AddProductGroupModalRef>(null);
  const { currentScreen, onPushScreen, onPopScreen, isProductDetailLoading } =
    useAddProductContext();
  const isProductEditable = useGetIsUserPermitted(['product_write']);
  //1. add product case: fetch selected customer divisions and assign default division and cfa,
  //2. update product case: fetch product details along with case 1,
  useUpdateAddProductInfo();

  const isProductDetails = React.useMemo(
    () => !!route.params?.id,
    [route.params?.id]
  );
  const headerText = React.useMemo(() => {
    if (isProductDetails) {
      return isProductDetailLoading ||
        currentScreen === AddProductScreenEnum.PREVIEW_SCREEN
        ? Strings.PRODUCT_DETAILS
        : currentScreen === AddProductScreenEnum.OTHER_DETAILS
        ? Strings.OTHER_DETAILS_OPTIONAL
        : Strings.UPDATE_PRODUCT;
    } else {
      return currentScreen === AddProductScreenEnum.PREVIEW_SCREEN
        ? Strings.PREVIEW_PRODUCT_DETAILS
        : currentScreen === AddProductScreenEnum.OTHER_DETAILS
        ? Strings.OTHER_DETAILS_OPTIONAL
        : Strings.ADD_PRODUCT;
    }
  }, [currentScreen, isProductDetails, isProductDetailLoading]);

  // add product modal open handler
  const onCategoryInputPress = React.useCallback(() => {
    addProductGroupModalRef?.current?.onOpenCategoryModal();
  }, []);
  const onAssignCfaBtnPress = React.useCallback(() => {
    addProductGroupModalRef?.current?.onOpenCfaSelectionModal();
  }, []);
  const onSelectDivisionBtnPress = React.useCallback(() => {
    addProductGroupModalRef?.current?.onOpenDivisionSelectModal();
  }, []);
  const onOpenImageActionModal = React.useCallback(() => {
    addProductGroupModalRef?.current?.onOpenImageActionModal();
  }, []);

  const onEditImage = React.useCallback((imageIndex: number) => {
    setSelectedImgId(imageIndex);
    onOpenImageActionModal();
  }, []);

  const onSubmitCropImage = React.useCallback(
    (imgs: UploadFile[]) => {
      if (isCropImgsAppend) {
        setImages((prev) => [...prev, ...imgs]);
      } else {
        setImages(imgs);
      }
    },
    [isCropImgsAppend]
  );

  const onCropImageModalOpen = React.useCallback(
    (
      imgs: UploadFile[],
      isAppend: boolean,
      currentImageIndex: number | null
    ) => {
      setSelectedImgId(currentImageIndex);
      setIsCropImgsAppend(isAppend);
      setCropImgs(imgs);

      addProductGroupModalRef?.current?.onOpenCropImageModal();
    },
    []
  );

  const onPressUploadBanner = () => {
    //  Todo
  };
  const resetSelectedImageId = () => {
    setSelectedImgId(null);
  };

  const onUpdateCurrentScreen = (screen: AddProductScreenEnum) => {
    onPushScreen(screen);
  };

  const fetchGalleryPhotos = async () => {
    try {
      const photos = await CameraRoll.getPhotos({
        first: 20, // Number of photos to retrieve
        assetType: 'Photos', // 'All', 'Photos', or 'Videos'
      });

      const tempPhotos = [
        {
          id: uuidv4(),
          type: '',
          path: '',
          isEmpty: true,
        },
        ...photos.edges.map((node) => ({
          id: uuidv4(),
          path: node.node.image.filepath || node.node.image.uri,
          type: node.node.type || DocumentMimeTypes.JPEG,
        })),
      ];
      setGallerImgs(tempPhotos);
    } catch (error) {
      console.log('photo library error => ', error);
    }
  };

  const onUploadImage = () => {
    checkPhotoPermission({
      onSuccess: async () => {
        await fetchGalleryPhotos();
        addProductGroupModalRef.current?.onOpenAddProductModal();
      },
    });
  };

  const isBackButtonEnable =
    currentScreen === AddProductScreenEnum.PREVIEW_SCREEN ||
    AddProductScreenEnum.OTHER_DETAILS;
  const onGoBack = () => {
    onPopScreen();
  };

  // side effects
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onPopScreen();
        return true;
      }
    );
    return () => backHandler.remove();
  }, [onPopScreen]);

  const getProductDetailActions = () => {
    return (
      <View style={[globalStyles.flexRowAlFlexEnd]}>
        <TouchableOpacity
          onPress={() => {
            onPushScreen(AddProductScreenEnum.PRODUCT_INFO);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.EDIT}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].white} />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mB12,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        <TopHeader
          headerText={headerText}
          onCrossPress={!isBackButtonEnable && onGoBack}
          onGoBack={isBackButtonEnable && onGoBack}
          truncateText={false}
          containerStyles={[globalStyles.borderSolidBottomWidth1]}
          extraAction={
            isProductEditable &&
            isProductDetails &&
            currentScreen === AddProductScreenEnum.PREVIEW_SCREEN &&
            getProductDetailActions()
          }
        />
        {isProductDetails &&
          !isProductDetailLoading &&
          currentScreen !== AddProductScreenEnum.OTHER_DETAILS &&
          currentScreen !== AddProductScreenEnum.PREVIEW_SCREEN && (
            <ProductInfoTabBar />
          )}
        {(!isProductDetails || !isProductDetailLoading) && (
          <View style={[globalStyles.flex1, globalStyles.flexColJcSpaceBetn]}>
            <ScrollView
              contentContainerStyle={[globalStyles.gap24]}
              keyboardShouldPersistTaps={'handled'}
              keyboardDismissMode="interactive"
              showsVerticalScrollIndicator={false}
            >
              {currentScreen !== AddProductScreenEnum.PREVIEW_SCREEN &&
                currentScreen !== AddProductScreenEnum.OTHER_DETAILS && (
                  <Header screen={currentScreen} />
                )}
              {currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && (
                <ImageUploadSection
                  onUploadImage={onUploadImage}
                  onEditImage={onEditImage}
                  onOpenCropPress={onCropImageModalOpen}
                />
              )}
              {/* {currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && (
                  <BannerUploadSection onPress={onPressUploadBanner} />
              )} */}
              {currentScreen === AddProductScreenEnum.PRODUCT_INFO && (
                <ProductEditForm onCategoryInputPress={onCategoryInputPress} />
              )}
              {currentScreen === AddProductScreenEnum.PREVIEW_SCREEN && (
                <ProductPreviewSection
                  loading={isProductDetails && isProductDetailLoading}
                />
              )}
              {currentScreen === AddProductScreenEnum.OTHER_DETAILS && (
                <OtherDetailsSection
                  onAssignCfaBtnPress={onAssignCfaBtnPress}
                  onSelectDivisionBtnPress={onSelectDivisionBtnPress}
                />
              )}
            </ScrollView>
            <Footer onUpdateCurrentScreen={onUpdateCurrentScreen} />
          </View>
        )}
        {/* {isProductDetails && isProductDetailLoading && <ListShimmerLoader />} */}
        {/*add product modals group */}
        <AddProductGroupModal
          ref={addProductGroupModalRef}
          cropImgs={cropImgs}
          galleryImgs={galleryImgs}
          onSubmitCropImage={onSubmitCropImage}
          currentCropImgPosition={selectedImgId}
          actionImgId={selectedImgId!}
          resetActionImgId={resetSelectedImageId}
          onMediaUpload={onCropImageModalOpen}
        />
      </View>
    </>
  );
};
