import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ThemeContext,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';

interface UPIIdListProps {
  data: any[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  editUPI: () => void;
  removeUPI: () => void;
}

export const UPIIdList: React.FC<UPIIdListProps> = ({
  data,
  columnConfig,
  editUPI,
  removeUPI,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getRowCellDataMap = (UPIIdts: any[]) => {
    return UPIIdts.map((item) => {
      return {
        UPIId: item?.UPIId ?? '-',
        phoneNumber: item?.phoneNumber ?? '-',
        UPIAccountHolderName: item?.UPIAccountHolderName ?? '-',
        settings: (
          <View style={styles.iconsContainer}>
            {!item?.isDefault && (
              <TouchableOpacity>
                <Icon
                  type="antdesign"
                  name="check"
                  size={20}
                  color="#808285"
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={editUPI}>
              <Z_SVGS.PencilIcon color='#808285' />
            </TouchableOpacity>
            <TouchableOpacity onPress={removeUPI}>
              <Image
                source={{ uri: Z_SVGS.DeleteIcon }}
                style={{ height: 20, width: 20, marginLeft: 10 }}
              />
            </TouchableOpacity>
          </View>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  return (
    <View
      style={[
        styles.container,
        {
          width: '98%',
          borderColor: theme.enableEdit ? theme.input.border : '#DFE0E0',
        },
      ]}
    >
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data) ?? []}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    borderStyle: 'solid',
    borderColor: '#DFE0E0',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderRadius: 4,
  },
  iconsContainer: {
    width: 72,
    height: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});

export default UPIIdList;
