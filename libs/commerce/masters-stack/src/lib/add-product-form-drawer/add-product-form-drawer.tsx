import React, { useContext, useEffect, useState } from 'react';
import { View, Text, Modal } from 'react-native';
import Drawer from 'react-modern-drawer';
import {
  Modal as CustomModal,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { AddProductForm } from './add-product-form';
import { WarningModal } from './warning-modal';
import {
  Product,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';

export interface AddProductFormDrawerProps {
  open: boolean;
  closeDrawer: (refreshList: boolean) => void;
  productId: number;
}

export const AddProductFormDrawer: React.FC<AddProductFormDrawerProps> = ({
  open,
  closeDrawer,
  productId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [isHovered, setIsHovered] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [formEdited, setFormEdited] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] =
    useState<Product | null>();

  const [productDetailsAPI, productDetailsAPIResponse] =
    useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const onCloseDrawer = () => {
    if (formEdited) {
      setShowWarningModal(true);
    } else {
      setSelectedProductDetails(null);
      closeDrawer(false);
    }
  };

  useEffect(() => {
    if (productId !== -1) {
      productDetailsAPI({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          productVariantId: productId,
        },
        params: {
          pageNo: 1,
          pageSize: 10,
          customerId: selectedPrincipal?.inviteId,
        },
      });
    }
  }, [productId]);

  useEffect(() => {
    if (productDetailsAPIResponse?.isSuccess) {
      if (productDetailsAPIResponse?.data?.products?.length) {
        setSelectedProductDetails(productDetailsAPIResponse?.data?.products[0]);
      }
    }
  }, [productDetailsAPIResponse]);

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onCloseDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        <View
          style={[
            {
              backgroundColor: theme.drawer.header,
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
            },
          ]}
        >
          <Text
            style={[
              {
                color: theme.text.primary,
                fontSize: 20,
                ...theme.fontConfig.bold,
              },
            ]}
          >
            {productId === -1
              ? 'Add New Product'
              : selectedProductDetails?.productVariants[0]?.sku
              ? `${selectedProductDetails?.productVariants[0]?.sku} - SKU Code`
              : '-'}
          </Text>
          {isHovered ? (
            <img
              src={SVGS.HoverActive}
              onMouseLeave={handlePressOut}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
            />
          ) : (
            <img
              src={SVGS.Default}
              onMouseEnter={handlePressIn}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
            />
          )}
        </View>
        {productDetailsAPIResponse?.isLoading ? (
          <LoadingSpinner customStyle={{ flex: 1 }} size={'large'} />
        ) : productDetailsAPIResponse?.isError ||
          (productId !== -1 &&
            !productDetailsAPIResponse?.data?.products?.length) ? (
          <Text
            style={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              ...theme.fontConfig.regular,
            }}
          >
            Something went wrong!
          </Text>
        ) : (
          <AddProductForm
            setFormEdited={(val: boolean) => setFormEdited(val)}
            closeDrawer={closeDrawer}
            selectedProductDetails={selectedProductDetails}
          />
        )}
      </Drawer>
      <CustomModal
        open={showWarningModal}
        onClickClose={() => setShowWarningModal(false)}
        modalContent={
          <WarningModal
            description={
              'The changes made will be discarded if you close. Do you still want to close it?'
            }
            btnLeftText={'Discard'}
            btnLeftOnClick={() => {
              setShowWarningModal(false);
              setFormEdited(false);
              closeDrawer(false);
            }}
            btnRightText={'Continue Editing'}
            btnRightOnClick={() => setShowWarningModal(false)}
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
    </Modal>
  );
};
