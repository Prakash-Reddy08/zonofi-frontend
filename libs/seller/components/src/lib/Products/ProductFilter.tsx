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
import {
  useAppSelector,
  getFacetState,
  getFacetValueState,
  getFacetFilter,
} from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import { CheckListItem } from '../InvoiceFilter/CheckListItem';
import { useDispatch } from 'react-redux';
import _ from 'lodash';

interface ProductFilterProps {}

export interface FacetFilterData {
  facetId: number;
  facetValueId: number[];
}
export interface FacetData {
  searchTerm: string;
  searchId: number;
  facetValues: ProductInputItem[];
}
export interface ProductInputItem {
  id: string;
  value: string;
  selected: boolean;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({}) => {
  const dynamicHeadingState = useAppSelector(getFacetState);
  const facets = dynamicHeadingState ? dynamicHeadingState : [];
  const [filter, setFilter] = useState<FacetFilterData[]>([]);
  const facetValues = useAppSelector(getFacetValueState);
  const [searchCriteria, setSearchCriteria] = useState<FacetData>();
  const dispatch = useDispatch();

  // useEffect(() => {
  //   const facetArray = facets.map((item) => {
  //     return {
  //       searchId: item?.id,
  //       searchTerm: '',
  //       facetValues: item?.values.map((x) => {
  //         return {
  //           id: x.id.toString(),
  //           value: x.facetValueCode,
  //           selected: false,
  //         };
  //       }),
  //     };
  //   });
  //   setSearchCriteria(facetArray);
  // }, []);
  // console.log(filter, 'product-filter');

  // const searchFacet = (searchKey: string, searchId: number) => {
  //   const searchResult = facetValues
  //     .filter((x) => x?.parentId === searchId)
  //     .find((x) =>
  //       x?.facetValueCode.toLowerCase().includes(searchKey.toLowerCase())
  //     );
  // };
  const updateFilter = (facetId: number, valueId: number) => {
    let temp = filter;
    if (temp?.find((x) => x.facetId === facetId)) {
      const index = temp?.findIndex((x) => x.facetId === facetId);
      if (temp[index].facetValueId.includes(valueId)) {
        temp[index] = {
          ...temp[index],
          facetValueId: temp[index].facetValueId?.filter((x) => x !== valueId),
        };
      } else {
        temp[index] = {
          ...temp[index],
          facetValueId: [...temp[index].facetValueId, valueId],
        };
      }
    } else {
      temp = [...temp, { facetId: facetId, facetValueId: [valueId] }];
    }
    setFilter(temp);
  };

  const accordionList = facets.map((item) => {
    return {
      title: item?.name,
      contents: (
        <>
          <SearchBar
            placeholder={`Search ${item?.name}`}
            setSearchTerm={(value) => {
              if (value.length > 2) {
                const filtered = item?.values
                  .filter((x) =>
                    x?.facetValueCode
                      .toLowerCase()
                      .includes(value?.toLowerCase())
                  )
                  .map((x) => {
                    return {
                      id: x?.id.toString(),
                      value: x?.facetValueCode,
                      selected: false,
                    };
                  });
                if (!_.isEmpty(filtered)) {
                  setSearchCriteria({
                    searchId: item?.id,
                    searchTerm: value,
                    facetValues: filtered,
                  });
                } else {
                  setSearchCriteria({
                    searchId: 0,
                    searchTerm: '',
                    facetValues: [],
                  });
                }
              }
            }}
          />
          <FlatList
            data={
              searchCriteria?.searchId === item.id &&
              searchCriteria?.searchTerm.length > 2
                ? searchCriteria?.facetValues
                : item?.values.map((x) => {
                    return {
                      id: x?.id.toString(),
                      value: x?.facetValueCode,
                      selected: false,
                    };
                  })
            }
            renderItem={({ item }) => (
              <CheckListItem
                listItem={item}
                setSelectedValue={(id, value, isSelected) => {
                  const facetId = facetValues?.find(
                    (x) => x?.id.toString() === id
                  ).parentId;
                  updateFilter(facetId, Number(id));
                }}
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
              dispatch(getFacetFilter(filter));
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
