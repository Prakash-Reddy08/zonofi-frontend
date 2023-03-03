import React, { useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import {
  FlatList,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Popup from 'reactjs-popup';
import { SmartFilterAccordion } from './Accordion';
import { colors } from './colors';
import { FilterIcon } from '../Icons';
import { SmartFilterGradiantButton } from './GradiantButton';
import { SmartFilterSearchBar } from './SearchBar';
import {
  useAppSelector,
  dispatch,
  userOperations,
  customersList,
  getFilters,
  ListInputItemOptions,
  StringInputItemOptions,
  updateListInputItem,
  updateListSearchInputItem,
  updateAppliedFilters,
  updateBooleanInputItem,
  BooleanInputItemOptions,
  addBooleanInputItem,
  hierarchyRoutesList,
  getSelectedPrincipal,
  addStringInputItems,
  updateStringInputItems,
  productsList,
} from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { SmartFilterCheckListItem } from './CheckListItem';
import { connect } from 'react-redux';

interface SmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  workspaceId?: string;
  customersList?: any;
  hierarchyRoutesList?: any;
  salesPage?: boolean;
  productsList?: any;
}

const SmartFilter: React.FC<SmartFilterProps> = ({
  workspaceId,
  listInputItemOptions,
  customersList,
  productsList,
  booleanInputItemOptions,
  stringInputItemOptions,
  hierarchyRoutesList,
  salesPage = false,
}) => {
  const [showFilter, setShowFilter] = useState(true);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  useEffect(() => {
    listInputItemOptions &&
      listInputItemOptions?.forEach((x) => {
        switch (x) {
          case ListInputItemOptions.customers:
            customersList(workspaceId);
            break;
          case ListInputItemOptions.routes:
            hierarchyRoutesList(workspaceId);
            break;
          case ListInputItemOptions.products:
            salesPage
              ? productsList({
                  workspaceId: workspaceId,
                })
              : productsList({
                  sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
                  customerWorksapceId: selectedPrincipal?.workspaceId,
                });
            break;
          // case ListInputItemOptions.productsDivisions:
          //   break;
          // case ListInputItemOptions.productsFacets:
          //   salesPage
          //     ? productsFacetsList({
          //         workspaceId: workspaceId,
          //       })
          //     : productsFacetsList({
          //         sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          //         customerWorksapceId: selectedPrincipal?.workspaceId,
          //       });
          //   break;
          default:
            break;
        }
      });
    booleanInputItemOptions &&
      booleanInputItemOptions.forEach((x) => {
        dispatch(
          addBooleanInputItem({
            key: x,
            value: false,
          })
        );
      });
    stringInputItemOptions &&
      stringInputItemOptions?.forEach((x) => {
        dispatch(
          addStringInputItems({
            key: x,
            value: '',
          })
        );
      });
  }, [salesPage]);

  const storeFilterInputs = useAppSelector(getFilters);

  const getBooleanInputItem = () => {
    return Object.keys(storeFilterInputs.booleanInputItem)?.map((key) => {
      return (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={styles.paymentIncludeText}>{`${key}`}</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#007AB2' }}
            thumbColor={'#fff'}
            onValueChange={(value) => {
              dispatch(
                updateBooleanInputItem({
                  key: key,
                  value: value,
                })
              );
            }}
            value={storeFilterInputs.booleanInputItem[key]}
          />
        </View>
      );
    });
  };

  const getListInputItem = () => {
    return Object.keys(storeFilterInputs?.listInputItem)?.map((key) => {
      return {
        title: key,
        type: key,
        contents: (
          <>
            <SmartFilterSearchBar
              placeholder={`Search ${key} Name`}
              defaultValue={
                storeFilterInputs.searchInputItem.listInputItem[key]
                  ? storeFilterInputs?.searchInputItem.searchTerm
                  : ''
              }
              setSearchTerm={(value) => {
                dispatch(
                  updateListSearchInputItem({
                    searchTerm: value,
                    value: storeFilterInputs?.listInputItem[key]?.filter((x) =>
                      x?.value?.toLowerCase()?.includes(value?.toLowerCase())
                    ),
                    key: key,
                  })
                );
              }}
            />
            <FlatList
              data={
                storeFilterInputs.searchInputItem.searchTerm !== ''
                  ? storeFilterInputs?.searchInputItem.listInputItem[key]
                  : storeFilterInputs?.listInputItem[key]
              }
              extraData={storeFilterInputs?.listInputItem[key]}
              renderItem={({ item }) => (
                <SmartFilterCheckListItem
                  setSelectedValue={(id, value, isSelected) => {
                    const newValue = storeFilterInputs.listInputItem[key].map(
                      (item) => {
                        return {
                          ...item,
                          selected: item.id === id ? isSelected : item.selected,
                        };
                      }
                    );
                    dispatch(
                      updateListInputItem({
                        value: newValue,
                        key: key,
                      })
                    );
                  }}
                  listItem={item}
                />
              )}
              style={styles.listStyle}
            />
          </>
        ),
        icon: (
          <Icon
            type="material-community"
            name={'account-outline'}
            size={20}
            style={{ paddingHorizontal: 5 }}
          />
        ),
      };
    });
  };

  const getStringInputItem = () => {
    return Object.keys(storeFilterInputs?.stringInputItem)?.map((key) => {
      return {
        title: key,
        type: key,
        contents: (
          <View style={styles.inputBox}>
            <TextInput
              value={
                storeFilterInputs.stringInputItem[key]
                  ? storeFilterInputs?.stringInputItem[key].value
                  : ''
              }
              onChangeText={(text) => {
                dispatch(
                  updateStringInputItems({
                    key: key,
                    value: text,
                  })
                );
              }}
              style={styles.lightText}
            />
          </View>
        ),
        icon: (
          <Icon
            type="font-awesome5"
            name={'at'}
            size={20}
            style={{ paddingHorizontal: 5 }}
          />
        ),
      };
    });
  };
  const accordionList = () => {
    const listArray = getListInputItem();
    const stringArray = getStringInputItem();
    return [...listArray, ...stringArray].length > 0
      ? [...listArray, ...stringArray]
      : [];
  };

  return (
    <TouchableOpacity
      onPress={() => {
        setShowFilter(true);
      }}
    >
      <Popup
        trigger={
          <View style={styles.filterButton}>
            <View style={{ paddingRight: 6 }}>
              <FilterIcon />
            </View>
            <Text style={styles.lightText}>Filter</Text>
          </View>
        }
        on={'click'}
        position={'bottom right'}
        onClose={() => {
          setShowFilter(true);
        }}
      >
        {showFilter && (
          <View style={styles.container}>
            {!_.isEmpty(storeFilterInputs?.booleanInputItem) &&
              getBooleanInputItem()}
            <Text style={styles.semiBoldText}>FILTERS</Text>
            <SmartFilterAccordion list={accordionList()} />
            <SmartFilterGradiantButton
              colors={[colors.pictonBlue, colors.starCommandBlue]}
              text={'Apply Filter'}
              onPress={() => {
                dispatch(updateAppliedFilters());
              }}
            />
          </View>
        )}
      </Popup>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterButton: {
    backgroundColor: colors.onyx,
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 42,
    width: 99,
    alignItems: 'center',
  },
  lightText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white,
  },
  lightTextGrey: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee,
  },
  container: {
    backgroundColor: colors.onyx,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 15,
    width: 250,
  },
  semiBoldText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    color: colors.manatee,
    fontWeight: '600',
    letterSpacing: 1,
    paddingTop: 10,
    paddingBottom: 20,
  },
  paymentIncludeText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.manatee,
    fontWeight: '300',
    paddingTop: 10,
    paddingBottom: 10,
  },
  inputBox: {
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  dropDownStyle: {
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white,
  },
  listStyle: {
    maxHeight: 200,
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  return {
    workspaceId: user.workspaceId,
  };
};

const mapDispatchToProps = {
  customersList: customersList,
  hierarchyRoutesList: hierarchyRoutesList,
  productsList: productsList,
};

export default connect(mapStateToProps, mapDispatchToProps)(SmartFilter);
