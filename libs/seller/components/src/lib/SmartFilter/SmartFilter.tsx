import React, { useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import {
  FlatList,
  StyleSheet,
  Switch,
  Text,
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
  updateListInputItem,
  updateListSearchInputItem,
  hierarchyRoutesList,
  updateSelectedFilters,
} from '@zonofi/seller-store';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { CheckListItem } from './CheckListItem';
import { SVGS } from '../Assets';
import { connect } from 'react-redux';

interface SmartFilterProps {
  listInputItemOptions: ListInputItemOptions
  workspaceId?: string
  customersList?: any
}

const SmartFilter: React.FC<SmartFilterProps> = ({
  workspaceId,
  listInputItemOptions,
  customersList,
}) => {

  const [showFilter, setShowFilter] = useState(true);
  useEffect(() => {
    listInputItemOptions.map((x) => {
      switch (x) {
        case ListInputItemOptions.customers:
          customersList(workspaceId);
          break;
        case ListInputItemOptions.routes:
          hierarchyRoutesList(workspaceId);
          break;

        default:
          break;
      }
    });
  }, []);

  // const listInputItemsAPIsStack: {
  //   [K: string]: (message: ListInputItemOptions) => void;
  // } = {
  //   [MessageType.TEXT_MESSAGE]: processTextMessages,
  //   [MessageType.TEXT]: processTextMessages,
  //   [MessageType.TIMELINE]: processTimeLineMessages,
  //   [MessageType.CHANNEL_MEMBER_CREATED]: processChannelMemberCreated,
  //   [MessageType.CHANNEL_MEMBER_REMOVED]: processChannelMemberRemoved,
  //   [MessageType.CHANNEL_MEMBER_UPDATED]: processChannelMemberUpdated,
  //   [MessageType.WORK_SPACE_INVITE_SENT]: processWorkspaceInvite,
  //   [MessageType.WORK_SPACE_MEMBER_REMOVED]: processWorkspaceMemberRemoved,
  // };

  const storeFilterInputs = useAppSelector(getFilters);

  useEffect(() => {
    console.log(showFilter, 'showFiltershowFilter')
  }, [showFilter])



  const accordionList = () => {
    if (storeFilterInputs?.listInputItem) {
      return Object.keys(storeFilterInputs?.listInputItem)?.map((key) => {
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
                      value: storeFilterInputs?.listInputItem[key]?.filter((x) =>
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
    return null;
  };
  return (
    <TouchableOpacity onPress={() => {
      setShowFilter(true);
    }}>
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
        {showFilter && <View style={styles.container}>
          {includePayments && (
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
              dispatch(updateSelectedFilters())
            }}
          />
        </View>}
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
};

export default connect(mapStateToProps, mapDispatchToProps)(SmartFilter);
