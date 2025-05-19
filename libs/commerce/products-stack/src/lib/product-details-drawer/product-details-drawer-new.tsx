import React, { useContext } from 'react';
import './index.css';
import ProductDetails from './components/ProductDetails/ProductDetails';
import { Drawer } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';

interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  selectedId?: number;
  includeSku?: boolean;
  showAddToCart?: boolean;
  selectedSku?: string;
  fetchProducts?: () => void;
  onOpenEditDrawer?: () => void;
  getForSpecificCustomer?: boolean;
  productId?: number;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  open,
  closeDrawer,
  selectedId,
  includeSku = false,
  showAddToCart = true,
  selectedSku,
  fetchProducts,
  onOpenEditDrawer,
  getForSpecificCustomer,
  productId,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <Drawer
      open={open}
      onClose={() => {
        closeDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: theme.drawer.background,
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <ProductDetails
        onOpenEditDrawer={onOpenEditDrawer}
        selectedId={selectedId?.toString()}
        onClose={() => {
          closeDrawer();
        }}
        open={open}
        getForSpecificCustomer={getForSpecificCustomer}
        productId={productId}
      />
    </Drawer>
  );
};

export default ProductDetailsDrawer;
