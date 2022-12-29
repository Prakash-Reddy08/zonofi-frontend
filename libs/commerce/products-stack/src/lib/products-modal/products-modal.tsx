import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, Modal, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '../../../../../seller/components/src/lib/BlurView';
import ProductsList from '../products-list/products-list';
import ProductSearch from '../product-search/product-search';

export const ProductsModal = () => {
  return (
    <Modal animationType="fade" transparent visible={true} onDismiss={() => {}}>
      <BlurView />
      <View style={styles.productsModalBackground}>
        <View style={styles.productsListModal}>
          <ProductSearch
            placeholder="Search By SKU, Product Name..."
            filterInput=""
            onSearchPress={() => {}}
          />
          <Text style={styles.tableTitle}>Frequently Ordered SKUs</Text>
          <View style={styles.tableContainer}>
            <ProductsList />
          </View>
          <View style={styles.modalButtonContainer}>
            <LinearGradient
              colors={true ? ['#50C9FF', '#007AB2'] : ['#34353E', '#34353E']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonContainer}
            >
              <TouchableOpacity onPress={() => {}} style={styles.modalButton}>
                <Text
                  style={[styles.addOrderButtonLabel, { color: '#FFFFFF' }]}
                >
                  Add To Order
                </Text>
              </TouchableOpacity>
            </LinearGradient>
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
    backgroundColor: '#21222B',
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
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  tableTitle: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'Fira Sans',
    color: '#9295A5',
    opacity: 1,
    textAlign: 'left',
    fontWeight: 'bold',
    marginTop: 25,
  },
  searchContainer: {
    width: '100%',
    height: '10%',
    minHeight: 45,
    backgroundColor: '#000000',
  },
  tableContainer: {
    width: '100%',
    height: '65%',
    minHeight: 300,
  },
});

export default ProductsModal;
