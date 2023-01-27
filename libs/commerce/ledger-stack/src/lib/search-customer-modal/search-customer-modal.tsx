import { SVGS } from '@zonofi/commerce-design-system';
import {
  Button,
  CheckListItem,
  colors,
  fontConfig,
  SearchBar,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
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
  customerList: { name: string; code: string }[];
  onAddCustomers: (ids: string[]) => void;
}

export const SearchCustomerModal: React.FC<SearchCustomerModalProps> = ({
  openModal,
  onClose,
  customerList,
  onAddCustomers,
}) => {
  const [searchKey, setSearchKey] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [data, setData] = useState(customerList);
  useEffect(() => {
    if (searchKey.length > 2) {
      const temp = data.filter((x) =>
        x.name.toLowerCase().includes(searchKey.toLowerCase())
      );
      setData(temp);
    } else {
      setData(customerList);
    }
  }, [searchKey]);

  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={openModal}
      onDismiss={onClose}
    >
      <View style={styles.blur} />
      <View style={styles.modalContainer}>
        <View style={styles.container}>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ width: '70%', alignItems: 'flex-end' }}>
              <Text
                style={{
                  ...fontConfig.default.regular,
                  color: colors.white.color,
                  fontSize: 26,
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
              <Image
                style={styles.image}
                source={{
                  uri: SVGS.CloseIcon,
                }}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              alignSelf: 'center',
              width: '80%',
              justifyContent: 'space-between',
              flex: 1,
            }}
          >
            <View
              style={{
                borderColor: colors.onyx.color,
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
                }}
              >
                <TextInput
                  defaultValue={''}
                  placeholder={''}
                  placeholderTextColor={colors.manatee.color}
                  autoFocus
                  returnKeyType="search"
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 16,
                    color: colors.white.color,
                    width: '80%',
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
                data={data ?? []}
                renderItem={({ item }) => (
                  <CheckListItem
                    listItem={{
                      id: item?.code,
                      value: item?.name,
                    }}
                    onPress={onItemPress}
                    selectedIds={selectedIds}
                  />
                )}
              />
            </View>
            <Button
              text="Continue"
              variant="gradient"
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              style={{
                backgroundColor: colors.emerald.color,
                borderRadius: 4,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: '4%',
                marginVertical: '2%',
              }}
              textStyle={{
                ...fontConfig.default.semiBold,
                fontSize: 16,
                color: colors.white.color,
              }}
              onPress={() => onAddCustomers(selectedIds)}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    width: '30%',
    height: '90%',
    minHeight: 550,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: colors.darkGunmetal.color,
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
