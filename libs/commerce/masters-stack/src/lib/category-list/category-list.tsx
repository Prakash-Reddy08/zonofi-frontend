import { Categories } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  CustomSvg,
  Environment,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { ActivityIndicator } from 'react-native-paper';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface CategoryListProps {
  data: Categories[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEdit?: (id: number) => any;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  onClickEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const loggedInUserType = useGetLoggedInUserType();

  const getRowCellDataMap = (data: Categories[]) => {
    return data.map((item: Categories, index) => {
      return {
        categories: item?.translations[0]?.name,
        CategoryCode: item?.translations[0]?.categoryCode,
        products: '-',
        customers: '-',
        actions:
          loggedInUserType === 'principal' ? (
            <Popup
              trigger={
                <View
                  style={[
                    {
                      borderRadius: 4,
                      marginLeft: 10,
                      borderWidth: 1,
                      borderColor: 'transparent',
                      width: 30,
                      height: 30,
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center'
                    },
                    selectedId === item?.id && {
                      ...theme.filterButton.selected,
                    },
                  ]}
                >
                  <Icon
                    type={'entypo'}
                    name={'dots-three-vertical'}
                    size={16}
                    color={
                      selectedId === item?.id
                        ? theme.filterButton.selected.borderColor
                        : theme.filter.text
                    }
                  />
                </View>
                // [
                //   styles.buttonStyle,
                //   {
                //     backgroundColor: theme.enableEdit
                //       ? 'rgb(33, 34, 43)'
                //       : '#4481B41A',
                //     borderColor: theme.enableEdit ? '#474747' : '#4481B480',
                //   },
                // ]
              }
              open={open}
              onOpen={() => {
                setSelectedId(item?.id);
                setOpen(true);
              }}
              onClose={() => {
                setSelectedId(0);
                setOpen(false);
              }}
              arrowStyle={{
                color: theme.enableEdit ? '#808285' : 'transparent',
              }}
              position={['bottom left', 'bottom right', 'top center']}
            >
              <View
                style={[
                  styles.popupContainer,
                  {
                    borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
                    backgroundColor: theme.enableEdit
                      ? '#21222b'
                      : theme.primary,
                  },
                ]}
              >
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        styles.subContainer,
                        {
                          backgroundColor: hovered
                            ? theme.enableEdit
                              ? theme.input.label
                              : '#4481B41A'
                            : 'transparent',
                        },
                      ]}
                      onPress={() =>
                        onClickEdit && onClickEdit(item?.translations[0]?.id)
                      }
                    >
                      <CustomSvg
                        svg={SVGS.CreateIcon}
                        colors={{
                          fill: isPharmconnect
                            ? colors.steelBlue.color
                            : theme.secondary,
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            marginLeft: 5,
                            color: isPharmconnect
                              ? colors.steelBlue.color
                              : theme.secondary,
                            ...theme.fontConfig.regular,
                          },
                        ]}
                      >
                        Edit
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>

                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        styles.subContainer,
                        {
                          backgroundColor: hovered
                            ? theme.enableEdit
                              ? theme.input.label
                              : '#4481B41A'
                            : 'transparent',
                        },
                      ]}
                      onPress={() =>
                        onClickEdit && onClickEdit(item?.translations[0]?.id)
                      }
                    >
                      <CustomSvg
                        svg={SVGS.DeleteIcon}
                        colors={{
                          fill: '#DD360C',
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            marginLeft: 5,
                            color: '#DD360C',
                            ...theme.fontConfig.regular,
                          },
                        ]}
                      >
                        Delete
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
              </View>
            </Popup>
          ) : null,
      };
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
};

export default CategoryList;

const styles = StyleSheet.create({
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 117,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  popupContainer: {
    height: 88,
    width: 191,
    borderRadius: 4,
    borderStyle: 'solid',
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    paddingVertical: 8,
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
  },
  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
});
