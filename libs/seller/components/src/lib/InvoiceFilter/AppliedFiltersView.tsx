// @ts-nocheck
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { colors } from './colors';
import { FilterInputs, InputItem, Operator } from './InvoiceFilter';

interface AppliedFiltersViewProps {
  selectedFilters: FilterInputs;
  setAppliedFilters: (keyValues: FilterInputs) => void;
  includePayments?: boolean;
  isReceivePayments?: boolean;
}
interface filters {
  key: string;
  value: InputItem[] | string | Operator;
}
export const AppliedFiltersView: React.FC<AppliedFiltersViewProps> = ({
  selectedFilters,
  setAppliedFilters,
  includePayments,
  isReceivePayments,
}) => {
  const [filters, setFilters] = useState<FilterInputs>(null);
  const [hover, setHover] = useState('');
  useEffect(() => {
    if (!_.isEmpty(selectedFilters)) {
      setFilters(selectedFilters);
    }
  }, [selectedFilters]);

  const handleItemsCancellation = (key: string) => {
    switch (key) {
      case 'status':
        setFilters((prevState) => ({
          ...prevState,
          status: [],
        }));
        break;
      case 'customers':
        setFilters((prevState) => ({
          ...prevState,
          customers: [],
        }));
        break;
      case 'routes':
        setFilters((prevState) => ({
          ...prevState,
          routes: [],
        }));
        break;
      case 'teamMembers':
        setFilters((prevState) => ({
          ...prevState,
          teamMembers: [],
        }));
        break;
      case 'customerCode':
        setFilters((prevState) => ({
          ...prevState,
          customerCode: '',
        }));
        break;
      case 'mobileNumber':
        setFilters((prevState) => ({
          ...prevState,
          mobileNumber: '',
        }));
        break;
      case 'paymentId':
        setFilters((prevState) => ({
          ...prevState,
          paymentId: '',
        }));
        break;
      case 'pendingAmount':
        setFilters((prevState) => ({
          ...prevState,
          pendingAmount: { value: '0', key: 'lt' },
        }));
        break;
      default:
        break;
    }
  };
  const handleItemCancellation = (key: string, item: InputItem) => {
    switch (key) {
      case 'status':
        setFilters((prevState) => ({
          ...prevState,
          status: filters.status.filter(
            (x) => x.id !== item.id && x.value !== item.value
          ),
        }));
        break;
      case 'customers':
        setFilters((prevState) => ({
          ...prevState,
          customers: filters.customers.filter(
            (x) => x.id !== item.id && x.value !== item.value
          ),
        }));
        break;
      case 'routes':
        setFilters((prevState) => ({
          ...prevState,
          routes: filters.routes.filter(
            (x) => x.id !== item.id && x.value !== item.value
          ),
        }));
        break;
      case 'teamMembers':
        setFilters((prevState) => ({
          ...prevState,
          teamMembers: filters.teamMembers.filter(
            (x) => x.id !== item.id && x.value !== item.value
          ),
        }));
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    setAppliedFilters(filters);
  }, [filters]);

  const getPopFilter = (filter: filters) => {
    return (
      <>
        <Popup
          trigger={
            !_.isEmpty(filter.value) && (
              <View style={styles.filterContainer}>
                <View
                  style={[
                    styles.circle,
                    {
                      backgroundColor: colors.jade,
                    },
                  ]}
                >
                  <Text style={styles.regularText}>{_.size(filter.value)}</Text>
                </View>
                <Text style={styles.regularText}>
                  {`${getKeyToDisplay(filter.key)}`}
                </Text>
                <div
                  onMouseEnter={() => setHover(filter.key)}
                  onMouseLeave={() => setHover('')}
                >
                  <TouchableOpacity
                    style={[
                      styles.circle,
                      {
                        backgroundColor: colors.manatee,
                      },
                    ]}
                  >
                    <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        handleItemsCancellation(filter.key);
                      }}
                      size={15}
                      color={hover == filter.key ? colors.onyx : colors.white}
                    />
                  </TouchableOpacity>
                </div>
              </View>
            )
          }
          on={'click'}
          position={'bottom center'}
        >
          {_.isArray(filter.value) &&
            !_.isEmpty(filter.value) &&
            filter.value.map((item) => (
              <View style={styles.filterContainer}>
                <Text style={styles.regularText}>{item.value}</Text>
                <div
                  onMouseEnter={() => setHover(item.value)}
                  onMouseLeave={() => setHover('')}
                >
                  <TouchableOpacity
                    style={[
                      styles.circle,
                      {
                        backgroundColor: colors.manatee,
                      },
                    ]}
                  >
                    <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        handleItemCancellation(filter.key, item);
                      }}
                      size={15}
                      color={hover == item.value ? colors.onyx : colors.white}
                    />
                  </TouchableOpacity>
                </div>
              </View>
            ))}
        </Popup>
      </>
    );
  };
  const getOperatorFilter = (filter: filters) => {
    if (isOperator(filter.value) && filter.value.value !== '0') {
      return (
        <>
          <View style={styles.filterContainer}>
            <Text style={styles.regularText}>
              {`${getKeyToDisplay(filter.key)} is ${getOperatorText(
                filter.value.key
              )} ${filter.value.value}`}
            </Text>
            <div
              onMouseEnter={() => setHover(filter.key)}
              onMouseLeave={() => setHover('')}
            >
              <TouchableOpacity
                style={[
                  styles.circle,
                  {
                    backgroundColor: colors.manatee,
                  },
                ]}
              >
                <Icon
                  type="entypo"
                  name="cross"
                  onPress={() => {
                    handleItemsCancellation(filter.key);
                  }}
                  size={15}
                  color={hover == filter.key ? colors.onyx : colors.white}
                />
              </TouchableOpacity>
            </div>
          </View>
        </>
      );
    }
  };
  const getTextFilter = (filter: filters, isArray: Boolean = false) => {
    return (
      <>
        <View style={styles.filterContainer}>
          <Text style={styles.regularText}>
            {isArray
              ? `${getKeyToDisplay(filter?.key)} is ${filter.value[0]?.value}`
              : `${getKeyToDisplay(filter.key)} is ${filter.value}`}
          </Text>
          <div
            onMouseEnter={() => setHover(filter.key)}
            onMouseLeave={() => setHover('')}
          >
            <TouchableOpacity
              style={[
                styles.circle,
                {
                  backgroundColor: colors.manatee,
                },
              ]}
            >
              <Icon
                type="entypo"
                name="cross"
                onPress={() => {
                  handleItemsCancellation(filter.key);
                }}
                size={15}
                color={hover == filter.key ? colors.onyx : colors.white}
              />
            </TouchableOpacity>
          </div>
        </View>
      </>
    );
  };

  const getKeyToDisplay = (key: string) => {
    let keyValue = '';
    switch (key.toLowerCase()) {
      case 'status':
        keyValue = 'Status';
        break;
      case 'customers':
        keyValue = 'Customer';
        break;
      case 'routes':
        keyValue = 'Route';
        break;
      case 'teammembers':
        keyValue = 'Team Member';
        break;
      case 'pendingamount':
        keyValue = includePayments
          ? 'Paid Amount'
          : isReceivePayments
          ? 'Received Amount'
          : 'Pending Amount';
        break;
      case 'paymentid':
        keyValue = 'Payment Id';
        break;
      case 'mobilenumber':
        keyValue = 'Mobile Number';
        break;
      default:
        keyValue = 'Customer Code';
        break;
    }
    return keyValue;
  };
  function isOperator(
    value: InputItem[] | Operator | string
  ): value is Operator {
    return (value as Operator).value !== undefined;
  }
  function isInputItem(
    value: InputItem[] | Operator | string
  ): value is InputItem[] {
    return (
      (value as InputItem[])[0] !== undefined &&
      (value as InputItem[])[0].id !== undefined
    );
  }
  const getOperatorText = (operator: string) => {
    let operatorText = '';
    switch (operator) {
      case 'lt':
        operatorText = 'less Than';
        break;
      case 'gt':
        operatorText = 'Greater Than';
        break;
      default:
        operatorText = 'equals to';
        break;
    }
    return operatorText;
  };
  const FilterOptions = (filter: filters) => {
    const filterType = typeof filter.value;
    if (filterType === 'string' && !_.isEmpty(filter.value)) {
      return getTextFilter(filter);
    } else if (isInputItem(filter.value)) {
      if (filter.value?.length === 1) {
        return getTextFilter(filter, true);
      } else {
        return getPopFilter(filter);
      }
    } else {
      return getOperatorFilter(filter);
    }
  };
  return (
    appliedFilterState(filters) && (
      <View style={styles.container}>
        <Text style={styles.regularText}>Applied Filters</Text>
        {Object.keys(filters).map((x) =>
          FilterOptions({
            key: x,
            value: filters[x],
          })
        )}
      </View>
    )
  );
};

const appliedFilterState = (filters: FilterInputs) => {
  const state =
    !_.isNil(filters) &&
    (!_.isEmpty(filters.customerCode) ||
      !_.isEmpty(filters.mobileNumber) ||
      !_.isEmpty(filters.paymentId) ||
      filters.customers.length > 0 ||
      filters.status.length > 0 ||
      filters.routes.length > 0 ||
      filters.teamMembers.length > 0 ||
      parseFloat(filters.pendingAmount.value) > 0);
  return state;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunmetal,
    paddingVertical: 10,
    paddingHorizontal: 30,
    paddingLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white,
    lineHeight: 20,
  },
  filterContainer: {
    backgroundColor: colors.onyx,
    borderColor: colors.outerSpace,
    padding: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 4,
    marginLeft: '1.3%',
    bordeRadius: 5,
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
