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

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const categorySelectionModalRef = React.useRef<BottomSheetModal>(null);
  const customerCFAsSelectionModalRef = React.useRef<BottomSheetModal>(null);

  const onOpenAddProductModal = () => {
    addProductModalRef.current?.present();
  };
  const onOpenCategoryModal = React.useCallback(() => {
    categorySelectionModalRef.current?.present();
  }, []);

  const onOpenCfaAssignModal = React.useCallback(() => {
    customerCFAsSelectionModalRef.current?.present();
  }, []);

  const onPressUploadBanner = () => {
    //  Todo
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
            <ImageUploadSection onPress={onOpenAddProductModal} />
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
            <OtherDetailsSection onAssignCfaBtnPress={onOpenCfaAssignModal} />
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
          customerCFAsSelectionModalRef.current?.close();
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN,
            params: {
              data: selectedItems,
              isFromAddProduct: true,
            },
          });
        }}
      />
    </View>
  );
};
