import { SVGS } from '@zonofi/commerce-design-system';
import { HeadDivision } from '@zonofi/seller-rtk-store';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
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
import { Text, TouchableOpacity } from 'react-native';
import { Hoverable } from 'react-native-web-hover';

interface HeadDivisionListProps {
  data: HeadDivision[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEdit: (headDivisionId: string) => any;
}

export const HeadDivisionList: React.FC<HeadDivisionListProps> = ({
  data,
  columnConfig,
  onClickEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {}
  );

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const loggedInUserType = useGetLoggedInUserType();

  const getRowCellDataMap = (data: HeadDivision[]) => {
    return data.map((headDivision, index) => {
      return {
        name: headDivision.name,
        code: headDivision.code,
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
                    },
                  ]}
                  onPress={() => onClickEdit && onClickEdit(headDivision?.id)}
                >
                  <CustomSvg
                    svg={SVGS.CreateIcon}
                    colors={{
                      fill: isPharmConnect
                        ? colors.steelBlue.color
                        : theme.secondary,
                    }}
                  />
                  <Text
                    style={[
                      {
                        fontSize: 16,
                        marginLeft: 5,
                        color: isPharmConnect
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
    <AllInclusiveTable columns={columns} data={getRowCellDataMap(data ?? [])} />
  );
};
