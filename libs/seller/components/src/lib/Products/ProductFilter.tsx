import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Popup from 'reactjs-popup';
import { Accordion } from '../InvoiceFilter';
import { colors } from '../InvoiceFilter';
import { FilterIcon } from '../Icons';
import { GradiantButton } from '../InvoiceFilter';
import { SearchBar } from '../InvoiceFilter';
import { useAppSelector, getFacetState } from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { CheckListItem } from '../InvoiceFilter/CheckListItem';

export enum ProductFilterType {
  ingredients,
  molecule,
}
interface ProductFilterProps {
  setSelectedFilters: (keyValues: ProductFilterInputs) => void;
  appliedFilters?: ProductFilterInputs;
  filters?: ProductFilterType[];
}

export interface FacetData {
  searchTerm: string;
  searchId: string;
  facetValues: ProductInputItem[];
}
export interface ProductInputItem {
  id: string;
  value: string;
  selected: boolean;
}
export interface ProductFilterInputs {
  ingredients: ProductInputItem[];
  molecule: ProductInputItem[];
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  setSelectedFilters,
  appliedFilters,
}) => {
  const initialFilterState = {
    ingredients: [],
    molecule: [],
  };
  const [filterInputs, setFilterInputs] =
    useState<ProductFilterInputs>(initialFilterState);
  const dynamicHeadingState = useAppSelector(getFacetState);
  const facets = dynamicHeadingState ? dynamicHeadingState : [];

  // const searchInitialState = {
  //   FacetData:[],
  // };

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

  const [searchCriteria, setSearchCriteria] = useState<FacetData[]>();
  const [defaultValues, setDefaultValues] = useState({
    ingredients: [],
    molecule: [],
  });

  useEffect(() => {
    const facetArray = facets.map((item) => {
      return {
        searchId: item?.id.toString(),
        searchTerm: '',
        facetValues: item?.values.map((x) => {
          return {
            id: x.id.toString(),
            value: x.facetValueCode,
            selected: false,
          };
        }),
      };
    });
    setSearchCriteria(facetArray);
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
    // const searchedIngredients = searchCriteria?.ingredients;
    // const searchedMolecule = searchCriteria?.molecule;
    // searchedIngredients?.map((x) => {
    //   if (
    //     selectedFilteredValues?.ingredients?.find((y) => y.value === x.value)
    //   ) {
    //     x.selected = true;
    //   }
    // });
    // searchedMolecule?.map((x) => {
    //   if (selectedFilteredValues?.molecule?.find((y) => y.value === x.value)) {
    //     x.selected = true;
    //   }
    // });

    setSearchCriteria((prevState) => ({
      ...prevState,
      //   customers: searchedCustomers,
      //   routes: searchedRoutes,
      //   teamMembers: searchedTeamMembers,
    }));
  };

  // useEffect(() => {
  //   if (searchCriteria?.searchTerm && searchCriteria.searchTerm.length > 2) {
  //     switch (searchCriteria?.searchKey) {
  //       case 'ingredients':
  //         const filteredIngredients = filterInputs?.ingredients?.filter((x) =>
  //           x.value
  //             .toLowerCase()
  //             .includes(searchCriteria.searchTerm.trim().toLowerCase())
  //         );
  //         if (!_isEmpty(filteredIngredients)) {
  //           setSearchCriteria((prevState) => ({
  //             ...prevState,
  //             ingredients: filteredIngredients.map((x) => ({
  //               id: x.id,
  //               selected: x.selected,
  //               value: x.value,
  //             })),
  //           }));
  //         }
  //         break;
  //       case 'molecule':
  //         const filteredMolecule = filterInputs?.molecule?.filter((x) =>
  //           x.value
  //             .toLowerCase()
  //             .includes(searchCriteria.searchTerm.trim().toLowerCase())
  //         );
  //         if (!_isEmpty(filteredMolecule)) {
  //           setSearchCriteria((prevState) => ({
  //             ...prevState,
  //             ingredients: filteredMolecule.map((x) => ({
  //               id: x.id,
  //               selected: x.selected,
  //               value: x.value,
  //             })),
  //           }));
  //         }
  //         break;
  //       default:
  //         break;
  //     }
  //   }
  // }, [searchCriteria?.searchTerm]);

  const updateFilterInputs = (
    values: ProductInputItem[],
    id: string,
    selected: boolean
  ) => {
    const updatedList = values.map((item) => {
      if (item.id === id) {
        return { ...item, selected: selected };
      }
      return item;
    });

    return updatedList;
  };

  const accordionList = facets.map((item) => {
    return {
      title: item?.name,
      contents: (
        <>
          <SearchBar
            placeholder={`Search ${item?.name}`}
            setSearchTerm={function (term: string): void {
              throw new Error('Function not implemented.');
            }}
          />
          <FlatList
            data={item?.values.map((x) => {
              return {
                id: x?.id.toString(),
                value: x?.facetValueCode,
                selected: false,
              };
            })}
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
    };
  });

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
  listStyle: {
    maxHeight: 200,
  },
});
