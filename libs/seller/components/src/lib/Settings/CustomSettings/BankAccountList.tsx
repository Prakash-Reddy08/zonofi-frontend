import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ThemeContext,
} from '@zonofi/shared';
import { BankAccount } from '@zonofi/seller-rtk-store';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';

interface BankAccountListProps {
  data: BankAccount[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  editAccount: () => void;
  removeAccount: () => void;
}

export const BankAccountList: React.FC<BankAccountListProps> = ({
  data,
  columnConfig,
  editAccount,
  removeAccount,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getRowCellDataMap = (bankAccounts: BankAccount[]) => {
    return bankAccounts.map((item) => {
      return {
        bankName: {
          title: item?.bankName || '-',
          image: item?.isUsedForCashBack ? (
            <View style={styles.tagStyle}>
              <Text
                style={[
                  styles.text,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              >
                DEFAULT
              </Text>
            </View>
          ) : null,
          isHyperLink: false,
          navigate: () => {},
        },
        accountNumber: item?.accountNumber ?? '-',
        accountHolderName: item?.accountHolderName ?? '-',
        ifscCode: item?.IFSCCode,
        alias: item?.bankName,
        settings: (
          <View style={styles.iconsContainer}>
            {!item?.isUsedForCashBack && (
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
            <TouchableOpacity onPress={editAccount}>
              <Z_SVGS.PencilIcon color='#808285' />
            </TouchableOpacity>
            <TouchableOpacity onPress={removeAccount}>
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
  tagStyle: {
    height: 15,
    width: 55,
    backgroundColor: '#dbffdf',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 3,
    marginLeft: 8,
  },
  text: {
    color: '#00C17F',
    fontSize: 12,
  },
  iconsContainer: {
    width: 72,
    height: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    
  },
});

export default BankAccountList;
