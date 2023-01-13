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
import { Accordion } from '../InvoiceFilter';
import { colors } from '../InvoiceFilter';
import { FilterIcon } from '../Icons';
import { GradiantButton } from '../InvoiceFilter';
import { SearchBar } from '../InvoiceFilter';
import {
  Customer,
  getFilterCustomerList,
  getFilterCustomerSearchList,
  useAppSelector,
  routesList,
  getRoutes,
  RoutesState,
  RouteState,
  dispatch,
  getCustomerState,
  invitesOperations,
} from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { CheckListItem } from '../InvoiceFilter/CheckListItem';
import { Picker } from '@react-native-picker/picker';
import { SVGS } from '../Assets';

export enum ProductFilterType {
  //   status,
  //   customers,
  //   routes,
  //   cutomerCode,
  //   paymentId,
  //   pendingAmount,
  //   includePendingPayments,
  //   teamMembers,
  //   mobileNumber,
  //   sku,
  //   mdmCode,
  ingredients,
  molecule,
}
interface ProductFilterProps {
  workspaceID: string;
  setSelectedFilters: (keyValues: ProductFilterInputs) => void;
  appliedFilters?: ProductFilterInputs;
  filters?: ProductFilterType[];
  //   includePayments?: boolean;
  //   screenForFilters?: string;
  //   isReceivePayments?: boolean;
}

export interface ProductInputItem {
  id: string;
  value: string;
  selected: boolean;
  icon?: string;
}
// export interface ProductOperator {
//   key: string;
//   value: string;
// }

export interface ProductFilterInputs {
  //   customers: ProductInputItem[];
  //   routes: ProductInputItem[];
  //   customerCode: string;
  //   paymentId: string;
  //   pendingAmount: ProductOperator;
  //   status: ProductInputItem[];
  //   includePendingPayments: boolean;
  //   teamMembers: ProductInputItem[];
  //   mobileNumber: string;
  //   sku: string;
  //   mdmCode: string;
  ingredients: ProductInputItem[];
  molecule: ProductInputItem[];
}

const filterStatusData = [
  { id: 'P', value: 'Success', icon: SVGS.StatusSuccess, selected: false },
  { id: 'F', value: 'Failed', icon: SVGS.StatusFailed, selected: false },
  { id: 'N', value: 'Cancelled', icon: SVGS.StatusCancelled, selected: false },
];

export const ProductFilter: React.FC<ProductFilterProps> = ({
  workspaceID,
  setSelectedFilters,
  appliedFilters,
  //   includePayments,
  //   isReceivePayments,
  //   screenForFilters,
}) => {
  const initialFilterState = {
    // customerCode: '',
    // customers: [],
    // routes: [],
    // pendingAmount: {
    //   value: '0',
    //   key: 'lt',
    // },
    // status: [],
    // includePendingPayments: false,
    // paymentId: '',
    // teamMembers: [],
    // mobileNumber: '',
    // sku: '',
    // mdmCode: '',
    ingredients: [],
    molecule: [],
  };
  const [filterInputs, setFilterInputs] =
    useState<ProductFilterInputs>(initialFilterState);
  const [statusData, setStatusData] =
    useState<ProductInputItem[]>(filterStatusData);

  const searchInitialState = {
    searchTerm: '',
    searchKey: '',
    // customers: [],
    // routes: [],
    // teamMembers: [],
    ingredients: [],
    molecule: [],
  };

  useEffect(() => {
    if (appliedFilters) {
      //   if (appliedFilterState(appliedFilters)) {
      // updateCustomersIncludingDefaultInputs(appliedFilters);
      // updateRoutesIncludingDefaultInputs(appliedFilters);
      // updateTeamMembersIncludingDefaultInputs(appliedFilters);
      // updateStatusIncludingDefaultInputs(appliedFilters);
      // setFilterInputs((prevState) => ({
      //   ...prevState,
      //   pendingAmount: appliedFilters?.pendingAmount,
      //   customerCode: appliedFilters?.customerCode,
      //   mobileNumber: appliedFilters?.mobileNumber,
      //   paymentId: appliedFilters?.paymentId,
      //   includePendingPayments: appliedFilters?.includePendingPayments,
      // }));
      //   } else {
      // setFilterInputs(initialFilterState);
      // setSearchCriteria(searchInitialState);
      // setStatusData(filterStatusData);
      // loadDefaultCustomers();
      // loadDefaultRoutes();
      // loadDefaultTeamMembers();
      //   }
    }
  }, [appliedFilters]);

  //   const updateStatusIncludingDefaultInputs = (data) => {
  //     const values = statusData;
  //     values?.map((x) => {
  //       data?.status?.find((y) => y.id === x.id)
  //         ? (x.selected = true)
  //         : (x.selected = false);
  //     });
  //     setStatusData(values);
  //   };

  const appliedFilterState = (filters: ProductFilterInputs) => {
    // const state =
    //   (!_.isNil(filters) &&
    //     (!_.isEmpty(filters.customerCode) ||
    //       !_.isEmpty(filters.mobileNumber) ||
    //       !_.isEmpty(filters.paymentId) ||
    //       filters.customers.length > 0 ||
    //       filters.status.length > 0 ||
    //       filters.routes.length > 0 ||
    //       filters.teamMembers.length > 0 ||
    //       parseFloat(filters.pendingAmount.value) > 0)) ||
    //   (includePayments && filters?.includePendingPayments);
    // return state;
  };

  const [searchCriteria, setSearchCriteria] = useState<{
    searchTerm: string;
    searchKey: string;
    // customers: ProductInputItem[];
    // routes: ProductInputItem[];
    // teamMembers: ProductInputItem[];
    ingredients: ProductInputItem[];
    molecule: ProductInputItem[];
  }>(searchInitialState);

  //   const customerData = useAppSelector(getCustomerState);
  //   const routesState: RoutesState = useAppSelector(getRoutes);
  //   const teamMembersData = invitesOperations.getAllSentTeamInvitesInWorkspace();
  const [defaultValues, setDefaultValues] = useState({
    // customers: [],
    // routes: [],
    // teamMembers: [],
    ingredients: [],
    molecule: [],
  });

  //   useEffect(() => {
  //     if (customerData && searchCriteria.searchTerm.length === 0) {
  //       let customers: Customer[] = Object.values(
  //         customerData?.filterCustomerData
  //       );
  //       customers = customers.slice(0, 10);
  //       updateCustomerInputs(customers);
  //       setDefaultValues((prevState) => ({
  //         ...prevState,
  //         customers: customers?.map((x) => ({
  //           id: x.id,
  //           value: x.companyName,
  //           selected: false,
  //         })),
  //       }));
  //     } else {
  //       customerData?.filterSearchedCustomer &&
  //         setSearchCriteria((prevState) => ({
  //           ...prevState,
  //           customers: Object.values(customerData?.filterSearchedCustomer)?.map(
  //             (x) => ({
  //               id: x.id,
  //               selected: filterInputs?.customers.find(
  //                 (y) => y.id === x.id && y.selected
  //               )
  //                 ? true
  //                 : false,
  //               value: x.companyName,
  //             })
  //           ),
  //         }));
  //     }
  //   }, [customerData?.filterCustomerData, customerData?.filterSearchedCustomer]);

  //   useEffect(() => {
  //     if (routesState?.state === RouteState.SUCCESS) {
  //       const routesData = routesState?.data;
  //       if (!_.isEmpty(routesData)) {
  //         const data = routesData?.map((x) => ({
  //           id: x.customerGroupId,
  //           value: x.customerGroupName,
  //           selected: false,
  //         }));
  //         setFilterInputs((prevState) => ({
  //           ...prevState,
  //           routes: data,
  //         }));
  //         setDefaultValues((prevState) => ({
  //           ...prevState,
  //           routes: data,
  //         }));
  //       }
  //     }
  //   }, [routesState]);

  //   useEffect(() => {
  //     if (!_.isEmpty(teamMembersData)) {
  //       const data = teamMembersData?.map((x) => ({
  //         id: x.id,
  //         value: x.name,
  //         selected: false,
  //       }));
  //       setFilterInputs((prevState) => ({
  //         ...prevState,
  //         teamMembers: data,
  //       }));
  //       setDefaultValues((prevState) => ({
  //         ...prevState,
  //         teamMembers: data,
  //       }));
  //     }
  //   }, [teamMembersData]);

  //   const updateCustomerInputs = (data: Customer[]) => {
  //     const newInputKeyValues = data.map((x) => ({
  //       id: x.id,
  //       selected: false,
  //       value: x.companyName,
  //     }));

  //     setFilterInputs((prevState) => ({
  //       ...prevState,
  //       customers: _.unionBy(
  //         newInputKeyValues,
  //         filterInputs?.customers.filter((x) => x.selected === true),
  //         'value'
  //       ),
  //     }));
  //   };

  //   const updateCustomersIncludingDefaultInputs = (data: ProductFilterInputs) => {
  //     const values = defaultValues;
  //     values?.customers?.map((x) => {
  //       data?.customers?.find((y) => y.id === x.id)
  //         ? (x.selected = true)
  //         : (x.selected = false);
  //     });
  //     setFilterInputs((prevState) => ({
  //       ...prevState,
  //       customers: _.unionBy(values?.customers, data?.customers, 'value'),
  //     }));
  //   };
  //   const updateRoutesIncludingDefaultInputs = (data: ProductFilterInputs) => {
  //     const values = defaultValues;
  //     values?.routes?.map((x) => {
  //       data?.routes?.find((y) => y.id === x.id)
  //         ? (x.selected = true)
  //         : (x.selected = false);
  //     });

  //     setFilterInputs((prevState) => ({
  //       ...prevState,
  //       routes: _.unionBy(values?.routes, data?.routes, 'value'),
  //     }));
  //   };
  //   const updateTeamMembersIncludingDefaultInputs = (
  //     data: ProductFilterInputs
  //   ) => {
  //     const values = defaultValues;
  //     values?.teamMembers?.map((x) => {
  //       data?.teamMembers?.find((y) => y.id === x.id)
  //         ? (x.selected = true)
  //         : (x.selected = false);
  //     });
  //     setFilterInputs((prevState) => ({
  //       ...prevState,
  //       teamMembers: _.unionBy(values?.teamMembers, data?.teamMembers, 'value'),
  //     }));
  //   };

  useEffect(() => {
    setFilterInputs(initialFilterState);
    // loadDefaultCustomers();
    // loadDefaultRoutes();
    // loadDefaultTeamMembers();
  }, []);

  //   const getSelectedFilters = () => {
  //     const selectedFilteredValues: ProductFilterInputs = initialFilterState;
  //     filterInputs.customers.map((customer) => {
  //       customer.selected && selectedFilteredValues.customers.push(customer);
  //     });
  //     filterInputs.routes.map((route) => {
  //       route.selected && selectedFilteredValues.routes.push(route);
  //     });
  //     filterInputs.teamMembers.map((member) => {
  //       member.selected && selectedFilteredValues.teamMembers.push(member);
  //     });
  //     filterInputs.status.map((status) => {
  //       status.selected && selectedFilteredValues.status.push(status);
  //     });
  //     filterInputs.ingredients.map((ingredient) => {
  //       ingredient.selected && selectedFilteredValues.status.push(ingredient);
  //     });
  //     filterInputs.molecule.map((mole) => {
  //       mole.selected && selectedFilteredValues.status.push(mole);
  //     });
  //     selectedFilteredValues.customerCode = filterInputs?.customerCode;
  //     selectedFilteredValues.mobileNumber = filterInputs?.mobileNumber;
  //     selectedFilteredValues.paymentId = filterInputs?.paymentId;
  //     selectedFilteredValues.pendingAmount = filterInputs?.pendingAmount;
  //     selectedFilteredValues.includePendingPayments =
  //       filterInputs?.includePendingPayments;
  //     selectedFilteredValues.sku = filterInputs?.sku;
  //     selectedFilteredValues.mdmCode = filterInputs?.mdmCode;
  //     updateSearchedFilters(selectedFilteredValues);
  //     return selectedFilteredValues;
  //   };

  const updateSearchedFilters = (
    selectedFilteredValues: ProductFilterInputs
  ) => {
    // const searchedCustomers = searchCriteria?.customers;
    // const searchedRoutes = searchCriteria?.routes;
    // const searchedTeamMembers = searchCriteria?.teamMembers;
    const searchedIngredients = searchCriteria?.ingredients;
    const searchedMolecule = searchCriteria?.molecule;
    // searchedCustomers?.map((x) => {
    //   if (selectedFilteredValues?.customers?.find((y) => y.value === x.value)) {
    //     x.selected = true;
    //   }
    // });
    // searchedRoutes?.map((x) => {
    //   if (selectedFilteredValues?.routes?.find((y) => y.value === x.value)) {
    //     x.selected = true;
    //   }
    // });
    // searchedTeamMembers?.map((x) => {
    //   if (
    //     selectedFilteredValues?.teamMembers?.find((y) => y.value === x.value)
    //   ) {
    //     x.selected = true;
    //   }
    // });
    searchedIngredients?.map((x) => {
      if (
        selectedFilteredValues?.ingredients?.find((y) => y.value === x.value)
      ) {
        x.selected = true;
      }
    });
    searchedMolecule?.map((x) => {
      if (selectedFilteredValues?.molecule?.find((y) => y.value === x.value)) {
        x.selected = true;
      }
    });

    setSearchCriteria((prevState) => ({
      ...prevState,
      //   customers: searchedCustomers,
      //   routes: searchedRoutes,
      //   teamMembers: searchedTeamMembers,
    }));
  };

  useEffect(() => {
    if (searchCriteria?.searchTerm && searchCriteria.searchTerm.length > 2) {
      switch (searchCriteria?.searchKey) {
        // case 'customer':
        //   const filteredCustomers = filterInputs?.customers?.filter((x) =>
        //     x.value
        //       .toLowerCase()
        //       .includes(searchCriteria.searchTerm.trim().toLowerCase())
        //   );
        //   if (!_isEmpty(filteredCustomers)) {
        //     setSearchCriteria((prevState) => ({
        //       ...prevState,
        //       customers: filteredCustomers.map((x) => ({
        //         id: x.id,
        //         selected: x.selected,
        //         value: x.value,
        //       })),
        //     }));
        //   } else {
        //     searchCustomer(searchCriteria.searchTerm);
        //   }
        //   break;
        // case 'route':
        //   if (routesState?.state === RouteState.SUCCESS) {
        //     const filteredRoutes = routesState?.data?.filter((x) =>
        //       x.customerGroupName
        //         .toLowerCase()
        //         .includes(searchCriteria.searchTerm.trim().toLowerCase())
        //     );
        //     if (!_isEmpty(filteredRoutes)) {
        //       setSearchCriteria((prevState) => ({
        //         ...prevState,
        //         routes: filteredRoutes.map((x) => ({
        //           id: x.customerGroupId,
        //           selected: filterInputs?.routes?.find(
        //             (y) => y.id === x.customerGroupId && y.selected
        //           )
        //             ? true
        //             : false,
        //           value: x.customerGroupName,
        //         })),
        //       }));
        //     }
        //   }
        //   break;
        // case 'teamMember':
        //   const filteredTeamMembers = filterInputs?.teamMembers?.filter((x) =>
        //     x.value
        //       .toLowerCase()
        //       .includes(searchCriteria.searchTerm.trim().toLowerCase())
        //   );
        //   if (!_isEmpty(filteredTeamMembers)) {
        //     setSearchCriteria((prevState) => ({
        //       ...prevState,
        //       teamMembers: filteredTeamMembers.map((x) => ({
        //         id: x.id,
        //         selected: x.selected,
        //         value: x.value,
        //       })),
        //     }));
        //   }
        //   break;
        case 'ingredients':
          const filteredIngredients = filterInputs?.ingredients?.filter((x) =>
            x.value
              .toLowerCase()
              .includes(searchCriteria.searchTerm.trim().toLowerCase())
          );
          if (!_isEmpty(filteredIngredients)) {
            setSearchCriteria((prevState) => ({
              ...prevState,
              ingredients: filteredIngredients.map((x) => ({
                id: x.id,
                selected: x.selected,
                value: x.value,
              })),
            }));
          }
          break;
        case 'molecule':
          const filteredMolecule = filterInputs?.molecule?.filter((x) =>
            x.value
              .toLowerCase()
              .includes(searchCriteria.searchTerm.trim().toLowerCase())
          );
          if (!_isEmpty(filteredMolecule)) {
            setSearchCriteria((prevState) => ({
              ...prevState,
              ingredients: filteredMolecule.map((x) => ({
                id: x.id,
                selected: x.selected,
                value: x.value,
              })),
            }));
          }
          break;
        default:
          break;
      }
    }
  }, [searchCriteria?.searchTerm]);

  //   const loadDefaultCustomers = async () => {
  //     const payloadObj = {
  //       workspaceId: workspaceID,
  //       pageNo: 1,
  //       pageSize: 10,
  //     };
  //     dispatch(getFilterCustomerList(payloadObj));
  //   };
  //   const loadDefaultRoutes = async () => {
  //     const payloadObj = {
  //       workspaceId: workspaceID,
  //       hierarchy: 'route',
  //     };
  //     dispatch(routesList(payloadObj));
  //   };
  //   const loadDefaultTeamMembers = async () => {
  //     const payloadObj = {
  //       workspaceId: workspaceID,
  //       pageNo: 1,
  //       pageSize: 10,
  //     };
  //     dispatch(invitesOperations.getSentTeamInvitesFromServer(payloadObj));
  //   };

  // Function for loading default using api

  //   const searchCustomer = async (searchCustomerText: string) => {
  //     const payloadObj = {
  //       workspaceId: workspaceID,
  //       pageNo: 1,
  //       pageSize: 10,
  //       searchKey: searchCustomerText,
  //     };
  //     dispatch(getFilterCustomerSearchList(payloadObj));
  //   };

  //   const toggleChange = (changedValue) => {
  //     setFilterInputs((prevState) => ({
  //       ...prevState,
  //       includePendingPayments: changedValue,
  //     }));
  //   };

  const updateFilterInputs = (
    values: ProductInputItem[],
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
      title: 'Drug',
      type: ProductFilterType.ingredients,
      contents: (
        <>
          <SearchBar
            defaultValue={
              searchCriteria?.searchKey === 'ingredients'
                ? searchCriteria?.searchTerm
                : ''
            }
            setSearchTerm={(value) => {
              if (value.length > 2) {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: value,
                  searchKey: 'ingredients',
                }));
              } else {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: '',
                  searchKey: 'ingredients',
                  ingredients: [],
                }));
              }
            }}
            placeholder="Search Drugs"
          />
          <FlatList
            data={
              searchCriteria?.searchTerm?.length > 2 &&
              searchCriteria.searchKey === 'ingredients'
                ? searchCriteria?.ingredients
                : filterInputs?.ingredients
            }
            extraData={filterInputs?.ingredients}
            renderItem={({ item }) => (
              <CheckListItem
                setSelectedValue={(id, value, isSelected) => {
                  setFilterInputs((prevState) => ({
                    ...prevState,
                    ingredients:
                      [...prevState.ingredients].filter((x) => x.id === id)
                        .length > 0
                        ? updateFilterInputs(
                            [...prevState.ingredients],
                            id,
                            isSelected
                          )
                        : [
                            ...prevState.ingredients,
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
        <Icon
          type="font-awesome5"
          name={'at'}
          size={20}
          style={{ paddingHorizontal: 5 }}
        />
      ),
    },
    {
      title: 'Molecule',
      type: ProductFilterType.molecule,
      contents: (
        <>
          <SearchBar
            defaultValue={
              searchCriteria?.searchKey === 'molecule'
                ? searchCriteria?.searchTerm
                : ''
            }
            setSearchTerm={(value) => {
              if (value.length > 2) {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: value,
                  searchKey: 'molecule',
                }));
              } else {
                setSearchCriteria((prevState) => ({
                  ...prevState,
                  searchTerm: '',
                  searchKey: 'molecule',
                  molecule: [],
                }));
              }
            }}
            placeholder="Search Molecule"
          />
          <FlatList
            data={
              searchCriteria?.searchTerm?.length > 2 &&
              searchCriteria.searchKey === 'molecule'
                ? searchCriteria?.molecule
                : filterInputs?.molecule
            }
            extraData={filterInputs?.molecule}
            renderItem={({ item }) => (
              <CheckListItem
                setSelectedValue={(id, value, isSelected) => {
                  setFilterInputs((prevState) => ({
                    ...prevState,
                    molecule:
                      [...prevState.molecule].filter((x) => x.id === id)
                        .length > 0
                        ? updateFilterInputs(
                            [...prevState.molecule],
                            id,
                            isSelected
                          )
                        : [
                            ...prevState.molecule,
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
        <Icon
          type="material-community"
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
          <Accordion list={accordionList} />
          <GradiantButton
            colors={[colors.pictonBlue, colors.starCommandBlue]}
            text={'Apply Filter'}
            onPress={() => {
              //   setSelectedFilters(getSelectedFilters());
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
