import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  colors,
  globalStyles,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SellerActionStackNavProps } from '../../../navigation';
import { BannerUploadSection } from './banner-upload-section';
import { Footer } from './footer';
import { Header } from './header';
import { ImageUploadSection } from './image-upload-section';
import { ProductEditForm } from './product-edit-form';
import { SwipeScreen } from './type';
import { AddProductMediaModal } from './add-product-media-modal';

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const onOpenAddProductModal = () => {
    addProductModalRef.current?.present();
  };
  const onPressUploadBanner = () => {
    //  Todo
  };
  const [swipeScreen, setSwipeScreen] = React.useState<SwipeScreen>(
    SwipeScreen.UPLOAD_MEDIA
  );

  const onUpdateSwipeScreen = (screen: SwipeScreen) => {
    setSwipeScreen(screen);
  };
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Add Product'}
        onCrossPress={() => {
          navigation.goBack();
        }}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pT16,
        ]}
      >
        <ScrollView contentContainerStyle={[globalStyles.gap24]}>
          <Header screen={swipeScreen} />
          {swipeScreen === SwipeScreen.UPLOAD_MEDIA && (
            <ImageUploadSection onPress={onOpenAddProductModal} />
          )}
          {/* {swipeScreen === SwipeScreen.UPLOAD_MEDIA && (
            <BannerUploadSection onPress={onPressUploadBanner} />
          )} */}
          {swipeScreen === SwipeScreen.PRODUCT_INFO && <ProductEditForm />}
        </ScrollView>
        <Footer
          screen={swipeScreen}
          onUpdateSwipeScreen={onUpdateSwipeScreen}
        />
      </View>
      <AddProductMediaModal ref={addProductModalRef} />
    </View>
  );
};
