import { SVGS } from '@zonofi/commerce-design-system';
import { textInputValidate } from '@zonofi/common';
import {
  getPrincipalWorkspaceDetails,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetDivisionsQuery,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { Button, CheckListItem, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState, useEffect } from 'react';
import {
  Modal,
  TouchableOpacity,
  View,
  Image,
  Text,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface SearchModalProps {
  openModal: boolean;
  onClose: () => void;
  variant:
    | 'customer'
    | 'team-member'
    | 'division'
    | 'remove-division'
    | 'product';
  onSubmit: (id: any) => void;
  openAnotherModal?: () => void;
  updateItems?: (listItems: ListItem[]) => void;
  updatedItems?: ListItem[];
  multiSelect: boolean;
}

export interface ListItem {
  id: string;
  name: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  openModal,
  onClose,
  variant,
  onSubmit,
  openAnotherModal,
  updateItems,
  updatedItems,
  multiSelect,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [searchKey, setSearchKey] = useState('');
  const [customerList, setCustomerList] = useState<ListItem[]>([]);
  const [teamMemberList, setTeamMemberList] = useState<ListItem[]>([]);
  const [divisionsList, setDivisionList] = useState<ListItem[]>([]);
  const [productList, setProductList] = useState<ListItem[]>([]);
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const [fetchTeamMember, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();

  useEffect(() => {
    fetchCustomers({
      workspaceId: workspaceId,
      searchKey: searchKey,
    });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    if (variant === 'customer' && selectedIds.length > 0) {
      const customers = customerList?.filter((x) =>
        selectedIds?.includes(x.id)
      );
      !_.isUndefined(updateItems) && updateItems(customers);
    }
  }, [selectedIds]);

  useEffect(() => {
    fetchDivisions({ workspaceId: workspaceId });
  }, [searchKey, workspaceId]);

  useEffect(() => {
    if (
      customersResponse.isSuccess &&
      customersResponse.data &&
      customersResponse.data.customers
    ) {
      setCustomerList(
        customersResponse.data?.customers.map((x: any) => {
          return { id: x.id, name: x.companyName };
        })
      );
    }
  }, [customersResponse]);

  useEffect(() => {
    fetchTeamMember({ workspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (teamMemberResponse.isSuccess && teamMemberResponse.data) {
      setTeamMemberList(
        teamMemberResponse.data.data?.map((x) => {
          return { id: x.id, name: x.name };
        })
      );
    }
  }, [teamMemberResponse]);

  useEffect(() => {
    if (divisionsResponse.isSuccess && divisionsResponse.data) {
      setDivisionList(
        divisionsResponse.data.divisions.map((x) => {
          return { id: x.code, name: x.name };
        })
      );
    }
  }, [divisionsResponse]);

  const onItemPress = (id: string) => {
    if (multiSelect) {
      if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter((x) => x !== id));
      } else {
        setSelectedIds([...selectedIds, id]);
      }
    } else {
      setSelectedIds([id]);
    }
  };

  const removePopSelector = () => {
    !_.isUndefined(updateItems) && updateItems([]);
    setSelectedIds([]);
    !_.isUndefined(openAnotherModal) && openAnotherModal();
    onClose();
  };

  const renderVariantList = () => {
    switch (variant) {
      case 'customer':
        return customerList;
      case 'division':
        return divisionsList;
      case 'team-member':
        return teamMemberList;
      case 'remove-division':
        return updatedItems && updatedItems;
      case 'product':
        return productList;
      default:
        return [];
    }
  };

  const renderText = () => {
    switch (variant) {
      case 'customer':
        return 'Search Customers';
      case 'team-member':
        return 'Search Team Members';
      case 'remove-division':
        return 'Remove Division';
      case 'product':
        return 'Product';
      default:
        return '';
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
          <View style={styles.row}>
            <View />
            {variant === 'division' ? (
              <View>
                <View style={styles.divisionHeader}>
                  <Text style={styles.regularText}>Selected Customer:</Text>
                  <Text style={styles.selectedText}>
                    {!_.isUndefined(updatedItems) && updatedItems[0]?.name}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.circle,
                      {
                        backgroundColor: colors.manatee.color,
                      },
                    ]}
                  >
                    <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        removePopSelector();
                      }}
                      size={15}
                      color={colors.onyx.color}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View>
                <Text style={styles.heading}>{renderText()}</Text>
              </View>
            )}
            <TouchableOpacity style={styles.iconView} onPress={onClose}>
              <Image
                style={styles.image}
                source={{
                  uri: SVGS.CloseIcon,
                }}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.dataContainer}>
            <View style={styles.listContainer}>
              <View style={[styles.row, { marginVertical: 10 }]}>
                <TextInput
                  defaultValue={''}
                  placeholder={''}
                  placeholderTextColor={colors.manatee.color}
                  autoFocus
                  returnKeyType="search"
                  style={styles.searchInput}
                  onChangeText={(text) => {
                    if (textInputValidate(text).success) {
                      setSearchKey(text);
                    }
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
                data={renderVariantList()}
                renderItem={({ item }) => (
                  <CheckListItem
                    listItem={{
                      id: item?.id,
                      value: item?.name ?? '',
                    }}
                    onPress={onItemPress}
                    selectedIds={selectedIds}
                  />
                )}
                // @ts-ignore
                style={{ height: '32vh' }}
              />
            </View>
            <Button
              text="Continue"
              variant="gradient"
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => {
                onSubmit(multiSelect ? selectedIds : selectedIds.join(''));
                setSelectedIds([]);
              }}
            />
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
    width: '50%',
    maxWidth: 600,
    height: '57%',
    minHeight: 400,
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
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  headerContainer: { width: '70%', alignItems: 'flex-end' },
  heading: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 26,
  },
  dataContainer: {
    alignSelf: 'center',
    width: '80%',
    justifyContent: 'space-between',
    flex: 1,
  },
  listContainer: {
    borderColor: colors.onyx.color,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: '5%',
    paddingVertical: '3%',
  },
  searchInput: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    width: '80%',
  },
  button: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '4%',
    marginVertical: '2%',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
  divisionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    fontSize: 13,
    ...fontConfig.default.medium,
    marginRight: 8,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
    lineHeight: 20,
  },
  selectedText: {
    fontSize: 13,
    ...fontConfig.default.semiBold,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
  },
  circle: {
    marginHorizontal: 5,
    height: 20,
    width: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchModal;
