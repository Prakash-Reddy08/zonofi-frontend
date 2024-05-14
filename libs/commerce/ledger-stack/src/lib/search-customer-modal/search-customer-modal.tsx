import { SVGS } from '@zonofi/commerce-design-system';
import { CustomerRecordsEntity } from '@zonofi/seller-rtk-store';
import {
  Button,
  CheckListItem,
  colors,
  fontConfig,
  SearchBar,
  ThemeContext,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import React, { useEffect, useState, useContext } from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Text,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface SearchCustomerModalProps {
  openModal: boolean;
  onClose: () => void;
  customerList: CustomerRecordsEntity[];
  onSelectCustomer: (ids: string) => void;
  searchKey: string;
  setSearchKey: (val: string) => void;
  initialSelectedCustomerId: string;
}

export const SearchCustomerModal: React.FC<SearchCustomerModalProps> = ({
  openModal,
  onClose,
  customerList,
  onSelectCustomer,
  searchKey,
  setSearchKey,
  initialSelectedCustomerId
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([initialSelectedCustomerId]);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  
  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(['']);
    } else {
      setSelectedIds([id]);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={openModal}
      onDismiss={onClose}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(8px)',
        }}
      />
      <View style={styles.modalContainer}>
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.enableEdit
                ? colors.darkGunmetal.color
                : theme.primary,
            },
          ]}
        >
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ width: '70%', alignItems: 'flex-end' }}>
              <Text
                style={{
                  ...fontConfig.default.regular,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.secondary,
                  fontSize: 26,
                  fontWeight: '600',
                }}
              >
                Select Customer
              </Text>
            </View>
            <TouchableOpacity
              style={styles.iconView}
              onPress={() => {
                onClose();
              }}
            >
              <Icon
                type={'antdesign'}
                name={'close'}
                color={colors.manatee.color}
                size={20}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              width: '88%',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignSelf: 'center',
              flex: 1,
            }}
          >
            <View
              style={{
                borderColor: theme.input.border,
                borderWidth: 1,
                borderRadius: 6,
                paddingHorizontal: '5%',
                paddingVertical: '3%',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  borderWidth: 1,
                  borderColor: theme.input.border,
                  borderRadius: 6, 
                  height: 35,
                  padding: 6,
                  marginBottom: 6,
                }}
              >
                <TextInput
                  defaultValue={''}
                  placeholder={''}
                  placeholderTextColor={theme.input.placeHolder}
                  autoFocus
                  returnKeyType="search"
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 16,
                    color: theme.text.primary,
                    width: '100%',
                  }}
                  onChangeText={(text) => {
                    setSearchKey(text);
                  }}
                />
                <Icon
                  type="material"
                  name="search"
                  color={colors.manatee.color}
                  size={20}
                />
              </View>
              <FlatList
                data={customerList ?? []}
                renderItem={({ item }) => (
                  <CheckListItem
                    listItem={{
                      id: item?.id,
                      value: item?.companyName ?? '',
                    }}
                    onPress={onItemPress}
                    selectedIds={selectedIds}
                  />
                )}
                style={{ height: 320 }}
              />
            </View>
            <TouchableOpacity
                onPress={() => {
                  onSelectCustomer(selectedIds[0])
                }}
                disabled={selectedIds[0] === ''}
              >
              <LinearGradient
                colors={['#4481B4', '#22415A']}
                style={{
                  width: '100%',
                  height: 56,
                  borderRadius: 6,
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#fff',
                      textAlign: 'center',
                    }}
                  >
                    Continue
                  </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '40%',
    minWidth: 380,
    maxWidth: 550,
    height: 560,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    // backgroundColor: colors.darkGunmetal.color,
  },
  iconView: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  image: {
    alignSelf: 'center',
    height: 20,
    width: 20,
  },
});

export default SearchCustomerModal;
