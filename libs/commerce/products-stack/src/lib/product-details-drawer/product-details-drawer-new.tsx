import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';
import Drawer from 'react-modern-drawer';
import { X, Edit, Leaf } from 'lucide-react';
import './index.css';
import ProductDetails from './components/ProductDetails/ProductDetails';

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
  setShouldOpenProductDetailsDrawer?: (val: boolean) => void;
}

export const ProductDetailsDrawer = ({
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
  setShouldOpenProductDetailsDrawer,
}: ProductDetailsDrawerProps) => {
  const [activeTab, setActiveTab] = React.useState('details');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'images', label: 'Images' },
    { id: 'cfas', label: 'CFAs' },
  ];

  React.useEffect(() => {
    if (open) {
      setDrawerOpen(open);
    }
  }, [open]);

  return (
    <Modal visible={drawerOpen} transparent animationType="fade">
      <Drawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setShouldOpenProductDetailsDrawer?.(false);
          closeDrawer();
        }}
        direction="right"
        style={{
          width: '500px',
          zIndex: 999999,
          display: 'flex',
        }}
      >
        <ProductDetails
          onOpenEditDrawer={onOpenEditDrawer}
          setDrawerOpen={setDrawerOpen}
          selectedId={selectedId?.toString()}
          onClose={() => {
            setDrawerOpen(false);
            setShouldOpenProductDetailsDrawer?.(false);
            closeDrawer();
          }}
          open={open}
          getForSpecificCustomer={getForSpecificCustomer}
          productId={productId}
        />
      </Drawer>
    </Modal>
  );
};

export default ProductDetailsDrawer;
