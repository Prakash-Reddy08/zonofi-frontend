import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  AddProductScreenEnum,
  checkPhotoPermission,
  colors,
  globalStyles,
  ImageCropModal,
  Strings,
  TopHeader,
  UploadFile,
  useAddProductContext,
  useCustomerDivisionFetch,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SellerActionStackNavProps } from '../../../navigation';
import { BannerUploadSection } from './banner-upload-section';
import { Footer } from './footer';
import { Header } from './header';
import { ImageUploadSection } from './image-upload-section';
import { ProductEditForm } from './product-edit-form';
import { AddProductMediaModal } from './add-product-media-modal';
import { ProductPreviewSection } from './product-preview-section';
import { CategorySelectionModal } from './category-selection-modal';
import { OtherDetailsSection } from './other-details-section';
import { BackHandler } from 'react-native';
import { ImageActionModal } from './image-action-modal';
import { HeadDivisionSelectionModal } from './head-division-selection-modal';
import { CfaSelectionModal } from './cfa-selection-modal';
import { PhotoProps } from './type';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { v4 as uuidv4 } from 'uuid';
import { DocumentMimeTypes } from '@zonofi/seller-rtk-store';

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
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
  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const categorySelectionModalRef = React.useRef<BottomSheetModal>(null);
  const cfaSelectionModal = React.useRef<BottomSheetModal>(null);
  const divisionSelectModalRef = React.useRef<BottomSheetModal>(null);
  const imageActionModalRef = React.useRef<BottomSheetModal>(null);
  const imageCropModalRef = React.useRef<BottomSheetModal>(null);
  const { currentScreen, onPushScreen, onPopScreen } = useAddProductContext();
  // fetch selected customer divisions and assign default division and cfa
  useCustomerDivisionFetch();
  const onOpenCategoryModal = React.useCallback(() => {
    categorySelectionModalRef.current?.present();
  }, []);

  const onOpenCfaAssignModal = React.useCallback(() => {
    cfaSelectionModal.current?.present();
  }, []);
  const onOpenDivisionSelectModal = React.useCallback(() => {
    divisionSelectModalRef.current?.present();
  }, []);
  const onOpenImageActionModal = React.useCallback(() => {
    imageActionModalRef.current?.present();
  }, []);

  const onEditImage = React.useCallback((imageIndex: number) => {
    setSelectedImgId(imageIndex);
    onOpenImageActionModal();
  }, []);

  const onCropImageSubmit = React.useCallback(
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

      imageCropModalRef.current?.present();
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
      console.log('galleryPhotos => ', photos.edges);
      setGallerImgs(tempPhotos);
    } catch (error) {
      console.log('photo library error => ', error);
    }
  };

  const onOpenAddProductModal = () => {
    checkPhotoPermission({
      onSuccess: async () => {
        await fetchGalleryPhotos();
        addProductModalRef.current?.present();
      },
    });
  };
  const isBackButtonEnable =
    currentScreen === AddProductScreenEnum.PREVIEW_SCREEN ||
    AddProductScreenEnum.OTHER_DETAILS;
  const onGoBack = () => {
    onPopScreen();
  };

  const onCrossPress = () => {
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

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={
          currentScreen === AddProductScreenEnum.PREVIEW_SCREEN
            ? 'Preview Product Details'
            : currentScreen === AddProductScreenEnum.OTHER_DETAILS
            ? Strings.OTHER_DETAILS_OPTIONAL
            : 'Add Product'
        }
        onCrossPress={!isBackButtonEnable && onCrossPress}
        onGoBack={isBackButtonEnable && onGoBack}
        truncateText={false}
        containerStyles={[globalStyles.borderSolidBottomWidth1]}
      />
      <View style={[globalStyles.flex1, globalStyles.flexColJcSpaceBetn]}>
        <ScrollView
          contentContainerStyle={[globalStyles.gap24]}
          keyboardShouldPersistTaps={'handled'}
          keyboardDismissMode="interactive"
        >
          {currentScreen !== AddProductScreenEnum.PREVIEW_SCREEN &&
            currentScreen !== AddProductScreenEnum.OTHER_DETAILS && (
              <Header screen={currentScreen} />
            )}
          {currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && (
            <ImageUploadSection
              onUploadImage={onOpenAddProductModal}
              onEditImage={onEditImage}
              onOpenCropPress={onCropImageModalOpen}
            />
          )}
          {/* {currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && (
            <BannerUploadSection onPress={onPressUploadBanner} />
          )} */}
          {currentScreen === AddProductScreenEnum.PRODUCT_INFO && (
            <ProductEditForm onCategoryInputPress={onOpenCategoryModal} />
          )}
          {currentScreen === AddProductScreenEnum.PREVIEW_SCREEN && (
            <ProductPreviewSection />
          )}
          {currentScreen === AddProductScreenEnum.OTHER_DETAILS && (
            <OtherDetailsSection
              onAssignCfaBtnPress={onOpenCfaAssignModal}
              onSelectDivisionBtnPress={onOpenDivisionSelectModal}
            />
          )}
        </ScrollView>
        <Footer onUpdateCurrentScreen={onUpdateCurrentScreen} />
      </View>

      {/* modals */}
      <AddProductMediaModal
        ref={addProductModalRef}
        galleryImgs={galleryImgs}
        onMediaUpload={onCropImageModalOpen}
      />
      <CategorySelectionModal ref={categorySelectionModalRef} />
      <CfaSelectionModal ref={cfaSelectionModal} />
      <ImageActionModal
        ref={imageActionModalRef}
        imageId={selectedImgId!}
        resetImageId={resetSelectedImageId}
      />
      <HeadDivisionSelectionModal ref={divisionSelectModalRef} />
      <ImageCropModal
        ref={imageCropModalRef}
        media={cropImgs}
        onSubmit={onCropImageSubmit}
        currentMediaPosition={selectedImgId}
      />
    </View>
  );
};
