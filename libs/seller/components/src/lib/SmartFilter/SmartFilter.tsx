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
import { Accordion } from './Accordion';
import { colors } from './colors';
import { FilterIcon } from '../Icons';
import { GradiantButton } from './GradiantButton';
import { SearchBar } from './SearchBar';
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
  hierarchyRoutesList,
  updateAppliedFilters,
  productsFacetsList,
  getSelectedPrincipal,
  addStringInputItems,
  updateStringInputItems,
} from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { CheckListItem } from './CheckListItem';
import { connect } from 'react-redux';

interface SmartFilterProps {
  listInputItemOptions: ListInputItemOptions[];
  workspaceId?: string;
  customersList?: any;
  productsFacetsList?: any;
  hierarchyRoutesList?: any;
  stringInputItemOptions: StringInputItemOptions[];
}

const SmartFilter: React.FC<SmartFilterProps> = ({
  workspaceId,
  listInputItemOptions,
  customersList,
  productsFacetsList,
  stringInputItemOptions,
}) => {
  const [showFilter, setShowFilter] = useState(true);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [includePending, setIncludePending] = useState(true);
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
          case ListInputItemOptions.productsFacets:
            productsFacetsList({
              sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
              workspaceId: workspaceId,
              customerWorksapceId: selectedPrincipal?.workspaceId,
            });
            setIncludePending(false);
            break;
          default:
            break;
        }
      });
  }, []);

  useEffect(() => {
    stringInputItemOptions &&
      stringInputItemOptions?.forEach((x) => {
        switch (x) {
          case StringInputItemOptions.customerCode:
            dispatch(
              addStringInputItems({
                key: StringInputItemOptions.customerCode,
                value: '',
              })
            );
            break;
          case StringInputItemOptions.paymentId:
            dispatch(
              addStringInputItems({
                key: StringInputItemOptions.paymentId,
                value: '',
              })
            );
            break;
          default:
            break;
        }
      });
  }, []);
  // const listInputItemsAPIsStack: {
  //   [K: string]: (message: ListInputItemOptions) => void;
  // } = {
  //   [ListInputItemOptions.customers]: customersList(workspaceId),
  //   [ListInputItemOptions.routes]: hierarchyRoutesList(workspaceId),
  //   [ListInputItemOptions.productsFacets]: productsFacetsList(workspaceId),

  // };

  const storeFilterInputs = useAppSelector(getFilters);

  useEffect(() => {
    console.log(showFilter, 'showFiltershowFilter');
  }, [showFilter]);

  const accordionList = () => {
    let listArray;
    let stringArray;
    if (storeFilterInputs?.listInputItem) {
      listArray = Object.keys(storeFilterInputs?.listInputItem)?.map((key) => {
        return {
          title: key,
          type: key,
          contents: (
            <>
              <SearchBar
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
                      value: storeFilterInputs?.listInputItem[key]?.filter(
                        (x) =>
                          x?.value
                            ?.toLowerCase()
                            ?.includes(value?.toLowerCase())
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
                  <CheckListItem
                    setSelectedValue={(id, value, isSelected) => {
                      const newValue = storeFilterInputs.listInputItem[key].map(
                        (item) => {
                          return {
                            ...item,
                            selected:
                              item.id === id ? isSelected : item.selected,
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
    }
    if (storeFilterInputs?.stringInputItem) {
      stringArray = Object.keys(storeFilterInputs?.stringInputItem)?.map(
        (key) => {
          return {
            title: key,
            type: key,
            contents: (
              <>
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
              </>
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
        }
      );
    }
    // if (stringInputItemOptions?.length > 0) {
    //   stringArray = stringInputItemOptions?.map((key) => {
    //     return {
    //       title: key,
    //       type: key,
    //       contents: (
    //         <>
    //           <View style={styles.inputBox}>
    //             <TextInput
    //               value={type}
    //               onChangeText={(text) => {}}
    //               style={styles.lightText}
    //             />
    //           </View>
    //         </>
    //       ),
    //       icon: (
    //         <Icon
    //           type="font-awesome5"
    //           name={'at'}
    //           size={20}
    //           style={{ paddingHorizontal: 5 }}
    //         />
    //       ),
    //     };
    //   });
    // }
    return [...listArray, ...stringArray].length > 0
      ? [...listArray, ...stringArray]
      : null;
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
            {includePending && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text style={styles.paymentIncludeText}>
                  Include pending payments
                </Text>
                <Switch
                  trackColor={{ false: '#767577', true: '#007AB2' }}
                  thumbColor={'#fff'}
                  onValueChange={(value) => {
                    // toggleChange(value);
                  }}
                  value={true}
                />
              </View>
            )}
            <Text style={styles.semiBoldText}>FILTERS</Text>
            <Accordion list={accordionList()} />
            <GradiantButton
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
  productsFacetsList: productsFacetsList,
  hierarchyRoutesList: hierarchyRoutesList,
};

export default connect(mapStateToProps, mapDispatchToProps)(SmartFilter);
