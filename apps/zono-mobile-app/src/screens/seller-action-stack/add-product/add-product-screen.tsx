import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  AddProductScreenEnum,
  colors,
  CustomerCFAsDivisionSelectionModal,
  globalStyles,
  Strings,
  TopHeader,
  useAddProductContext,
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
import {
  dispatch,
  DivisionDaum,
  updateSelectedCfaWithDivisions,
} from '@zonofi/seller-rtk-store';
import { ImageActionModal } from './image-action-modal';
import { HeadDivisionSelectionModal } from './head-division-selection-modal';

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
  const [selecteImgId, setSelectedImgId] = React.useState<number | null>(null);

  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const categorySelectionModalRef = React.useRef<BottomSheetModal>(null);
  const customerCFAsSelectionModalRef = React.useRef<BottomSheetModal>(null);
  const divisionSelectModalRef = React.useRef<BottomSheetModal>(null);
  const imageActionModalRef = React.useRef<BottomSheetModal>(null);

  const onOpenAddProductModal = () => {
    addProductModalRef.current?.present();
  };
  const onOpenCategoryModal = React.useCallback(() => {
    categorySelectionModalRef.current?.present();
  }, []);

  const onOpenCfaAssignModal = React.useCallback(() => {
    customerCFAsSelectionModalRef.current?.present();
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

  const onPressUploadBanner = () => {
    //  Todo
  };
  const resetSelectedImageId = () => {
    setSelectedImgId(null);
  };
  const { currentScreen, onPushScreen, onPopScreen } = useAddProductContext();
  const onUpdateCurrentScreen = (screen: AddProductScreenEnum) => {
    onPushScreen(screen);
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
      <AddProductMediaModal ref={addProductModalRef} />
      <CategorySelectionModal ref={categorySelectionModalRef} />
      <CustomerCFAsDivisionSelectionModal
        ref={customerCFAsSelectionModalRef}
        onBackdropPress={() => customerCFAsSelectionModalRef.current?.close()}
        onClose={() => customerCFAsSelectionModalRef.current?.close()}
        onPreviewButtonPress={(selectedItems) => {
          const modifiedPayload = selectedItems.map(
            (item: {
              id: string;
              supplierName: string;
              fulfillmentLocationCode: string;
              divisionData: DivisionDaum[];
            }) => ({
              id: item.id,
              name: item?.supplierName,
              cfaCode: item?.fulfillmentLocationCode,
              divisions: [],
            })
          );
          customerCFAsSelectionModalRef.current?.close();
          dispatch(
            updateSelectedCfaWithDivisions({
              type: 'batch',
              cfaList: modifiedPayload,
            })
          );
        }}
      />
      <ImageActionModal
        ref={imageActionModalRef}
        imageId={selecteImgId!}
        resetImageId={resetSelectedImageId}
      />
      <HeadDivisionSelectionModal ref={divisionSelectModalRef} />
    </View>
  );
};
