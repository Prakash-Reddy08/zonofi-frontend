import { SVGS } from '@zonofi/commerce-design-system';
import {
  colors,
  LinearGradientCard,
  Strings,
  fontConfig,
} from '@zonofi/shared';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface OrderDetailSortProps {
  modalVisible: boolean;
  setModalVisible: (val: boolean) => void;
  filterData: any;
  setFilterType: (val: string) => void;
  filterType: string;
  handleConfirm: (val: string) => void;
}

export const OrderDetailSort: React.FC<OrderDetailSortProps> = ({
  modalVisible,
  setModalVisible,
  filterData,
  setFilterType,
  filterType,
  handleConfirm,
}) => {
  const [selectedValue, setSelectedValue] = useState(filterType);

  const handleClose = () => {
    setModalVisible(true);
  };

  const handleSetValue = (val: string) => {
    setSelectedValue(val);
  };

  const renderPicker = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={modalVisible}
        onDismiss={() => handleClose}
      >
        <View style={styles.blur} />
        <View style={styles.productsModalBackground}>
          <View style={styles.productsListModal}>
            <Text style={styles.titleSort}>{'SORT BY'}</Text>
            <View style={styles.paperSubView}>
              {filterData?.map((el: any) => {
                return (
                  <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.headerText}>{el.title}</Text>
                    <TouchableOpacity
                      onPress={() => handleSetValue(el.value)}
                      style={{ alignSelf: 'center' }}
                    >
                      {el.value === selectedValue ? (
                        <img
                          src={SVGS.CheckCircleIcon}
                          style={{ height: 36, width: 36 }}
                          alt=""
                        />
                      ) : (
                        <img
                          src={SVGS.CircleIcon}
                          style={{ height: 36, width: 36 }}
                          alt=""
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                );
              })}
              <View style={styles.modalButtonContainer}>
                <LinearGradientCard
                  colors={[
                    colors.blueGreenLinearGradient.firstColor,
                    colors.blueGreenLinearGradient.secondColor,
                  ]}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  cardStyle={styles.buttonContainer}
                >
                  <TouchableOpacity
                    onPress={() => handleConfirm(selectedValue)}
                    style={styles.modalButton}
                  >
                    <Text
                      style={[
                        styles.addOrderButtonLabel,
                        {
                          color: colors.zonoWhite.color,
                        },
                      ]}
                    >
                      {Strings.CONFIRM}
                    </Text>
                  </TouchableOpacity>
                </LinearGradientCard>
              </View>
              <View style={styles.modalButtonContainer}>
                <Pressable
                  onPress={() => setModalVisible(false)}
                  style={[styles.addOrderButtonLabel]}
                >
                  Cancel
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return <>{renderPicker()}</>;
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  addOrderButtonLabel: {
    fontSize: 16,
    ...fontConfig.default.semiBold,
    letterSpacing: 0,
    color: colors.zonoWhite.color,
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  buttonContainer: {
    borderRadius: 6,
    width: '100%',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: 56,
    alignItems: 'center',
  },
  productsListModal: {
    width: '40%',
    minHeight: 350,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: colors.darkGunmetal.tertiary,
    boxShadow:
      '0px 11px 15px -7px rgb(0 0 0 / 20%), 0px 24px 38px 3px rgb(0 0 0 / 14%), 0px 9px 46px 8px rgb(0 0 0 / 12%)',
  },
  productsModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(1px)',
    backgroundColor: colors.blackCoffee.primary,
  },
  headerText: {
    fontSize: 18,
    lineHeight: 36,
    color: colors.zonoWhite.color,
    fontFamily: 'Fira Sans',
    fontWeight: '400',
    paddingBottom: 6,
  },
  titleSort: {
    justifyContent: 'center',
    textAlign: 'center',
    color: colors.manatee.color,
    letterSpacing: 1.4,
    fontSize: 14,
  },
  paperSubView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
});

export default OrderDetailSort;
