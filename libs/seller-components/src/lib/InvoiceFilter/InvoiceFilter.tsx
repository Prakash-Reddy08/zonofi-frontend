import React, { useEffect, useState } from 'react';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Popup from 'reactjs-popup';
import { Accordion } from './Accordion';
import { colors } from './colors';
import FilterIcon from './FilterIcon';
import { GradiantButton } from './GradiantButton';
import { SearchBar } from './SearchBar';
import { dispatch } from '../../../App';
import { getCustomerState } from '@zonofi/seller-store';
// import { getCustomerState } from '../../../State/Ducks/Customers/customersSlice';
import {
  getRoutes,
  RoutesState,
  RouteState,
} from 'State/Ducks/Routes/RoutesSlice';
import { routesList } from 'State/Ducks/Routes/Operations';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import {
  getCustomerList,
  getCustomerSearchList,
} from 'State/Ducks/Customers/Operations';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { Customer } from 'State/Ducks/Customers/customerModel';
import { CheckListItem } from './CheckListItem';
import { Picker } from '@react-native-picker/picker';

export enum FilterType {
  customers,
  routes,
  cutomerCode,
  pendingAmount,
}
interface InvoiceFilterProps {
  workspaceID: string;
  setSelectedFilters: (keyValues: FilterInputs) => void;
  appliedFilters?: FilterInputs;
  filters?: FilterType[];
}

export interface InputItem {
  id: string;
  value: string;
  selected: boolean;
}
export interface Operator {
  key: string;
  value: string;
}

export interface FilterInputs {
  customers: InputItem[];
  routes: InputItem[];
  customerCode: string;
  pendingAmount: Operator;
}

export const InvoiceFilter: React.FC<InvoiceFilterProps> = ({
  workspaceID,
  setSelectedFilters,
  appliedFilters,
  filters,
}) => {
  const initialFilterState = {
    customerCode: '',
    customers: [],
    routes: [],
    pendingAmount: {
      value: '0',
      key: 'lt',
    },
  };
  const [filterInputs, setFilterInputs] =
    useState<FilterInputs>(initialFilterState);

  const searchInitialState = {
    searchTerm: '',
    searchKey: '',
    customers: [],
    routes: [],
  };

  useEffect(() => {
    if (appliedFilters) {
      if (appliedFilterState(appliedFilters)) {
        updateCustomersIncludingDefaultInputs(appliedFilters);
        updateRoutesIncludingDefaultInputs(appliedFilters);
        setFilterInputs((prevState) => ({
          ...prevState,
          pendingAmount: appliedFilters?.pendingAmount,
          customerCode: appliedFilters?.customerCode,
        }));
      } else {
        setFilterInputs(initialFilterState);
        setSearchCriteria(searchInitialState);
        loadDefaultCustomers();
        loadDefaultRoutes();
      }
    }
  }, [appliedFilters]);

  const appliedFilterState = (filters: FilterInputs) => {
    const state =
      !_.isNil(filters) &&
      (!_.isEmpty(filters.customerCode) ||
        filters.customers.length > 0 ||
        filters.routes.length > 0 ||
        parseFloat(filters.pendingAmount.value) > 0);
    return state;
  };

  const [searchCriteria, setSearchCriteria] = useState<{
    searchTerm: string;
    searchKey: string;
    customers: InputItem[];
    routes: InputItem[];
  }>(searchInitialState);

  const customerData = useAppSelector(getCustomerState);
  const routesState: RoutesState = useAppSelector(getRoutes);
  const [defaultValues, setDefaultValues] = useState({
    customers: [],
    routes: [],
  });

  useEffect(() => {
    if (customerData && searchCriteria.searchTerm.length === 0) {
      let customers: Customer[] = Object.values(customerData?.data);
      customers = customers.slice(0, 10);
      updateCustomerInputs(customers);
      setDefaultValues((prevState) => ({
        ...prevState,
        customers: customers?.map((x) => ({
          id: x.id,
          value: x.companyName,
          selected: false,
        })),
      }));
    } else {
      customerData?.searchedCustomer &&
        setSearchCriteria((prevState) => ({
          ...prevState,
          customers: Object.values(customerData?.searchedCustomer)?.map(
            (x) => ({
              id: x.id,
              selected: filterInputs?.customers.find(
                (y) => y.id === x.id && y.selected
              )
                ? true
                : false,
              value: x.companyName,
            })
          ),
        }));
    }
  }, [customerData]);

  useEffect(() => {
    if (routesState?.state === RouteState.SUCCESS) {
      const routesData = routesState?.data;
      if (!_.isEmpty(routesData)) {
        const data = routesData?.map((x) => ({
          id: x.customerGroupId,
          value: x.customerGroupName,
          selected: false,
        }));
        setFilterInputs((prevState) => ({
          ...prevState,
          routes: data,
        }));
        setDefaultValues((prevState) => ({
          ...prevState,
          routes: data,
        }));
      }
    }
  }, [routesState]);

  const updateCustomerInputs = (data: Customer[]) => {
    const newInputKeyValues = data.map((x) => ({
      id: x.id,
      selected: false,
      value: x.companyName,
    }));

    setFilterInputs((prevState) => ({
      ...prevState,
      customers: _.unionBy(
        newInputKeyValues,
        filterInputs?.customers.filter((x) => x.selected === true),
        'value'
      ),
    }));
  };

  const updateCustomersIncludingDefaultInputs = (data: FilterInputs) => {
    const values = defaultValues;
    values?.customers?.map((x) => {
      data?.customers?.find((y) => y.id === x.id)
        ? (x.selected = true)
        : (x.selected = false);
    });

    setFilterInputs((prevState) => ({
      ...prevState,
      customers: _.unionBy(values?.customers, data?.customers, 'value'),
    }));
  };
  const updateRoutesIncludingDefaultInputs = (data: FilterInputs) => {
    const values = defaultValues;
    values?.routes?.map((x) => {
      data?.routes?.find((y) => y.id === x.id)
        ? (x.selected = true)
        : (x.selected = false);
    });

    setFilterInputs((prevState) => ({
      ...prevState,
      routes: _.unionBy(values?.routes, data?.routes, 'value'),
    }));
  };

  useEffect(() => {
    setFilterInputs(initialFilterState);
    loadDefaultCustomers();
    loadDefaultRoutes();
  }, []);

  const getSelectedFilters = () => {
    const selectedFilteredValues: FilterInputs = initialFilterState;
    filterInputs.customers.map((customer) => {
      customer.selected && selectedFilteredValues.customers.push(customer);
    });
    filterInputs.routes.map((route) => {
      route.selected && selectedFilteredValues.routes.push(route);
    });
    selectedFilteredValues.customerCode = filterInputs?.customerCode;
    selectedFilteredValues.pendingAmount = filterInputs?.pendingAmount;
    updateSearchedFilters(selectedFilteredValues);
    return selectedFilteredValues;
  };

  const updateSearchedFilters = (selectedFilteredValues: FilterInputs) => {
    const searchedCustomers = searchCriteria?.customers;
    const searchedRoutes = searchCriteria?.routes;
    searchedCustomers?.map((x) => {
      if (selectedFilteredValues?.customers?.find((y) => y.value === x.value)) {
        x.selected = true;
      }
    });
    searchedRoutes?.map((x) => {
      if (selectedFilteredValues?.routes?.find((y) => y.value === x.value)) {
        x.selected = true;
      }
    });

    setSearchCriteria((prevState) => ({
      ...prevState,
      customers: searchedCustomers,
      routes: searchedRoutes,
    }));
  };

  useEffect(() => {
    if (searchCriteria?.searchTerm && searchCriteria.searchTerm.length > 2) {
      switch (searchCriteria?.searchKey) {
        case 'customer':
          const filteredCustomers = filterInputs?.customers?.filter((x) =>
            x.value
              .toLowerCase()
              .includes(searchCriteria.searchTerm.trim().toLowerCase())
          );
          if (!_isEmpty(filteredCustomers)) {
            setSearchCriteria((prevState) => ({
              ...prevState,
              customers: filteredCustomers.map((x) => ({
                id: x.id,
                selected: x.selected,
                value: x.value,
              })),
            }));
          } else {
            searchCustomer(searchCriteria.searchTerm);
          }
          break;
        case 'route':
          if (routesState?.state === RouteState.SUCCESS) {
            const filteredRoutes = routesState?.data?.filter((x) =>
              x.customerGroupName
                .toLowerCase()
                .includes(searchCriteria.searchTerm.trim().toLowerCase())
            );
            if (!_isEmpty(filteredRoutes)) {
              setSearchCriteria((prevState) => ({
                ...prevState,
                routes: filteredRoutes.map((x) => ({
                  id: x.customerGroupId,
                  selected: filterInputs?.routes?.find(
                    (y) => y.id === x.customerGroupId && y.selected
                  )
                    ? true
                    : false,
                  value: x.customerGroupName,
                })),
              }));
            }
          }
      }
    }
  }, [searchCriteria?.searchTerm]);

  const loadDefaultCustomers = async () => {
    const payloadObj = {
      workspaceId: workspaceID,
      pageNo: 1,
      pageSize: 10,
    };
    dispatch(getCustomerList(payloadObj));
  };
  const loadDefaultRoutes = async () => {
    const payloadObj = {
      workspaceId: workspaceID,
      hierarchy: 'route',
    };
    dispatch(routesList(payloadObj));
  };

  const searchCustomer = async (searchCustomerText: string) => {
    const payloadObj = {
      workspaceId: workspaceID,
      pageNo: 1,
      pageSize: 10,
      searchKey: searchCustomerText,
    };
    dispatch(getCustomerSearchList(payloadObj));
  };

  const updateFilterInputs = (
    values: InputItem[],
    id: string,
    selected: boolean
  ) => {
    let updatedList = values.map((item) => {
      if (item.id === id) {
        return { ...item, selected: selected };
      }
      return item;
    });

    return updatedList;
  };

  const accordionList = [
    {
      title: 'Customer Name',
      type: FilterType.customers,
      contents: (
        <>
          <SearchBar
            placeholder={'Search Customer Name'}
            defaultValue={
              searchCriteria?.searchKey === 'customer'
                ? searchCriteria?.searchTerm
                : ''
            }
            setSearchTerm={(value) => {
              if (value.length > 2) {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: value,
                  searchKey: 'customer',
                }));
              } else {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: '',
                  searchKey: 'customer',
                  customers: [],
                }));
              }
            }}
          />
          <FlatList
            data={
              searchCriteria?.searchTerm?.length > 2 &&
              searchCriteria.searchKey === 'customer'
                ? searchCriteria?.customers
                : filterInputs?.customers
            }
            extraData={filterInputs?.customers}
            renderItem={({ item }) => (
              <CheckListItem
                setSelectedValue={(id, value, isSelected) => {
                  setFilterInputs((prevState) => ({
                    ...prevState,
                    customers:
                      [...prevState.customers].filter((x) => x.id === id)
                        .length > 0
                        ? updateFilterInputs(
                            [...prevState.customers],
                            id,
                            isSelected
                          )
                        : [
                            ...prevState.customers,
                            { value: value, id: id, selected: isSelected },
                          ],
                  }));
                }}
                listItem={item}
              />
            )}
            style={styles.listStyle}
          />
        </>
      ),
      icon: (
        <MaterialCommunityIcons
          name={'account-outline'}
          size={20}
          style={{ paddingHorizontal: 5 }}
        />
      ),
    },
    {
      title: 'Routes',
      type: FilterType.routes,
      contents: (
        <>
          <SearchBar
            defaultValue={
              searchCriteria?.searchKey === 'route'
                ? searchCriteria?.searchTerm
                : ''
            }
            setSearchTerm={(value) => {
              if (value.length > 2) {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: value,
                  searchKey: 'route',
                }));
              } else {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: '',
                  searchKey: 'route',
                  routes: [],
                }));
              }
            }}
            placeholder="Search Routes Name"
          />
          <FlatList
            data={
              searchCriteria?.searchTerm?.length > 2 &&
              searchCriteria.searchKey === 'route'
                ? searchCriteria?.routes
                : filterInputs?.routes
            }
            extraData={filterInputs?.routes}
            renderItem={({ item }) => (
              <CheckListItem
                setSelectedValue={(id, value, isSelected) => {
                  setFilterInputs((prevState) => ({
                    ...prevState,
                    routes:
                      [...prevState.routes].filter((x) => x.id === id).length >
                      0
                        ? updateFilterInputs(
                            [...prevState.routes],
                            id,
                            isSelected
                          )
                        : [
                            ...prevState.routes,
                            { value: value, id: id, selected: isSelected },
                          ],
                  }));
                }}
                listItem={item}
              />
            )}
            style={styles.listStyle}
          />
        </>
      ),
      icon: (
        <FontAwesome5
          name={'route'}
          size={20}
          style={{ paddingHorizontal: 5 }}
        />
      ),
    },
    {
      title: 'Customer Code',
      type: FilterType.cutomerCode,
      contents: (
        <>
          <View style={styles.inputBox}>
            <TextInput
              value={filterInputs.customerCode}
              onChangeText={(text) =>
                setFilterInputs((prevState) => ({
                  ...prevState,
                  customerCode: text,
                }))
              }
              style={styles.lightText}
            />
          </View>
        </>
      ),
      icon: (
        <FontAwesome5 name={'at'} size={20} style={{ paddingHorizontal: 5 }} />
      ),
    },
    {
      title: 'Pending Amount',
      type: FilterType.pendingAmount,
      contents: (
        <>
          <Picker
            selectedValue={filterInputs?.pendingAmount?.key}
            onValueChange={(itemValue: string) => {
              setFilterInputs((prevSata) => ({
                ...prevSata,
                pendingAmount: {
                  key: itemValue,
                  value: filterInputs.pendingAmount?.value,
                },
              }));
            }}
            mode="dropdown"
            style={styles.dropDownStyle}
          >
            <Picker.Item label="less than" value={'lt'} />
            <Picker.Item label="equal to" value={'eq'} />
            <Picker.Item label="greater than" value={'gt'} />
          </Picker>
          <View style={styles.inputBox}>
            <Text style={styles.lightText}>{`₹ `}</Text>
            <TextInput
              value={filterInputs?.pendingAmount?.value}
              onChangeText={(text) => {
                const value = parseFloat(text.replace(/[^0-9\.]+/g, ''));
                setFilterInputs((prevSata) => ({
                  ...prevSata,
                  pendingAmount: {
                    key: filterInputs.pendingAmount.key,
                    value: isNaN(value) ? '0' : value?.toString(),
                  },
                }));
              }}
              style={styles.lightText}
            />
          </View>
        </>
      ),
      icon: (
        <MaterialCommunityIcons
          name={'progress-clock'}
          size={20}
          style={{ paddingHorizontal: 5 }}
        />
      ),
    },
  ];

  return (
    <TouchableOpacity>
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
      >
        <View style={styles.container}>
          <Text style={styles.semiBoldText}>FILTERS</Text>
          <Accordion
            list={
              !_.isUndefined(filters) && !_.isEmpty(filters)
                ? accordionList?.filter((x) => filters.indexOf(x.type) !== -1)
                : accordionList
            }
          />
          <GradiantButton
            colors={[colors.pictonBlue, colors.starCommandBlue]}
            text={'Apply Filter'}
            onPress={() => {
              setSelectedFilters(getSelectedFilters());
            }}
          />
        </View>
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
