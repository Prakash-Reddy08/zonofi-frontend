import { Division } from '@zonofi/seller-rtk-store';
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
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { ActivityIndicator } from 'react-native-paper';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEdit?: (id: string) => any;
}

export const DivisionList: React.FC<DivisionListProps> = ({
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

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const loggedInUserType = useGetLoggedInUserType();

  const getRowCellDataMap = (data: Division[]) => {
    return data.map((division, index) => {
      return {
        name: division.name,
        divisionCode: division.code,
        headerDivisionName: division?.headDivision?.name,
        headerDivisionCode: division?.headDivision?.code,
        noOfCustomers: division?.numberOfCustomer || '-',
        action:
          loggedInUserType === 'principal' ? (
            <Hoverable
              style={{
                display: 'flex',
                flexDirection: 'row',
                backgroundColor: 'transparent',
                justifyContent: 'flex-end',
              }}
            >
              {({ hovered }) => (
                <TouchableOpacity
                  style={[
                    {
                      display: 'flex',
                      flexDirection: 'row',
                      paddingVertical: 8,
                      paddingHorizontal: 15,
                      borderRadius: 4,
                      backgroundColor: hovered ? '#4481B41F' : 'inherit',
                      alignItems: 'center',
                    },
                  ]}
                  onPress={() => onClickEdit && onClickEdit(division?.id)}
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

export default DivisionList;
