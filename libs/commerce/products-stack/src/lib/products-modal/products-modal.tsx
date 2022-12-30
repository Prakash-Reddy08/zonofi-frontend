import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Modal,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradientCard, colors } from '@zonofi/shared';
import { BlurView } from '../../../../../seller/components/src/lib/BlurView';
import ProductsList from '../products-list/products-list';
import ProductSearch from '../product-search/product-search';

export const ProductsModal = () => {
  return (
    <Modal animationType="fade" transparent visible={true} onDismiss={() => {}}>
      <View style={styles.blur} />
      <View style={styles.productsModalBackground}>
        <View style={styles.productsListModal}>
          <ProductSearch
            placeholder="Search By SKU, Product Name..."
            filterInput=""
            onSearchPress={() => {}}
          />
          <Text style={styles.tableTitle}>Frequently Ordered SKUs</Text>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            style={styles.tableContainer}
          >
            <ProductsList />
          </ScrollView>
          <View style={styles.modalButtonContainer}>
            <LinearGradientCard
              colors={
                true
                  ? [
                      colors.blueGreenLinearGradient.firstColor,
                      colors.blueGreenLinearGradient.secondColor,
                    ]
                  : [colors.onyx.color, colors.onyx.color]
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              cardStyle={styles.buttonContainer}
            >
              <TouchableOpacity onPress={() => {}} style={styles.modalButton}>
                <Text
                  style={[
                    styles.addOrderButtonLabel,
                    { color: colors.zonoWhite.color },
                  ]}
                >
                  Add To Order
                </Text>
              </TouchableOpacity>
            </LinearGradientCard>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  productsListModal: {
    width: '80%',
    height: '75%',
    minHeight: 550,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: colors.darkGunmetal.color,
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 50,
  },
  buttonContainer: {
    borderRadius: 6,
    width: '30%',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: 56,
    alignItems: 'center',
  },
  productsModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addOrderButtonLabel: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: colors.zonoWhite.color,
    textTransform: 'capitalize',
    opacity: 1,
  },
  tableTitle: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'Fira Sans',
    color: colors.lightGrey.color,
    opacity: 1,
    textAlign: 'left',
    fontWeight: 'bold',
    marginTop: 25,
  },
  searchContainer: {
    width: '100%',
    height: '10%',
    minHeight: 45,
    backgroundColor: colors.black.color,
  },
  tableContainer: {
    width: '100%',
    height: '65%',
    minHeight: 300,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(1px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});

export default ProductsModal;
