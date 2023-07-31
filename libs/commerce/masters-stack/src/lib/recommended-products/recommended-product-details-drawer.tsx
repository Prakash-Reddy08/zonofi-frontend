import React, { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import Drawer from 'react-modern-drawer';
import {
  StyleSheet,
  View,
  Text,
  Modal,
  Image,
  TouchableOpacity,
} from 'react-native';
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import {
  ProductDetailsInputData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import RecommendedProductDetails from './recommended-product-details';
import ProductOtherDetails from '../product-other-details/product-other-details';

const emptyState = {
  title: '',
  shortTitle: '',
  description: '',
  sku: '',
  upc: '',
  hsn: '',
  price: '',
  msrp: 0,
  sortOrder: 0,
  minOrderQty: 0,
  maxOrderQty: 0,
  qtyMultiplier: 0,
  warranty: '',
  condition: '',
  baseUom: '',
  packSize: 0,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  taxCategory: 0,
  facets: [],
  taxCategoryName: '',
  division: [],
  cfa: [],
  collections: [],
  MRP: '',
  packingInfo: '',
};

export interface Props {
  open: boolean;
  closeDrawer: () => void;
  selectedId: number;
  includeSku?: boolean;
}

export const RecommendedProductDetailsDrawer: React.FC<Props> = ({
  open,
  closeDrawer,
  selectedId,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const enableIcon = salesView || cfaView;
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? (
              <Image source={{ uri: SVGS.DetailsGreen }} />
            ) : (
              <Image source={{ uri: SVGS.Details }} />
            )
          }
        />
      ),
      tabView: <RecommendedProductDetails productDetails={productDetails} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Other Info"
          icon={
            focus ? (
              <Image source={{ uri: SVGS.OtherInfoGreen }} />
            ) : (
              <Image source={{ uri: SVGS.OtherInfo }} />
            )
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '2%' }}>
          <ProductOtherDetails
            productDetails={productDetails}
            enableIcon={enableIcon}
          />
        </View>
      ),
    },
  ];
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View
            style={[
              styles.flex,
              { backgroundColor: theme.drawer.header, height: '5%' },
            ]}
          >
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                paddingTop: 10,
              }}
            >
              <Text
                style={[
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    fontSize: 22,
                  },
                ]}
              >
                {`${productDetails?.sku} - SKU Code`}
              </Text>
              {isHovered ? (
                <TouchableOpacity
                  onPress={closeDrawer}
                  onPressOut={handlePressOut}
                >
                  <Image source={{ uri: SVGS.HoverActive }} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={closeDrawer}
                  onPressIn={handlePressIn}
                >
                  <Image source={{ uri: SVGS.Default }} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 2,
  },
});
