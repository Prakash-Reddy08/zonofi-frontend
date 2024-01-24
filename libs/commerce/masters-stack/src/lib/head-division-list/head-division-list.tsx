import { SVGS } from '@zonofi/commerce-design-system';
import { HeadDivision } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  CustomSvg,
  ThemeContext,
  colors,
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

  const getRowCellDataMap = (data: HeadDivision[]) => {
    return data.map((headDivision, index) => {
      return {
        name: headDivision.name,
        code: headDivision.code,
        action: (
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
                    fill: colors.steelBlue.color,
                  }}
                />
                <Text
                  style={[
                    {
                      fontSize: 16,
                      marginLeft: 5,
                      color: colors.steelBlue.color,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  Edit
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        ),
      };
    });
  };

  return (
    <AllInclusiveTable columns={columns} data={getRowCellDataMap(data ?? [])} />
  );
};
