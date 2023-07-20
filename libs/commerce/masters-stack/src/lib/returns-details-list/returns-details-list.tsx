import React, { useContext } from 'react';
import { SVGS } from '../../../../design-system/src/lib/assets';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext
} from '@zonofi/shared';
import { Image, View, Text, StyleSheet } from 'react-native';
import {
  ReturnDetails
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import _ from 'lodash';
import moment from 'moment';
import ReturnTooltipTag from '../return-tooltip-tag/return-tooltip-tag';


/* eslint-disable-next-line */
export interface ReturnsDetailsListProps {
  data: ReturnDetails[];
  setIsOpen: (state: boolean) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const ReturnsDetailsList: React.FC<ReturnsDetailsListProps> = ({
  data,
  setIsOpen,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getRowCellDataMap = (returns: ReturnDetails[]) => {
    return returns.map((item) => {
      return {
        batchNumber: (
          <View
            style={styles.textWrapper}
          >
            {item?.batchNumber}
            <ReturnTooltipTag tagType={item?.status?.toUpperCase()} />
          </View>
        ),
        title: (
          <View
            style={styles.textWrapper}
          >
            {item?.title}
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 14,
                  color: theme.table.underline,
                  ...theme.fontConfig.regular,
                  padding: 0,
                  margin: 0,
                  marginBottom: 3,
                  textDecorationLine: 'underline',
                }}
                onPress={() => { }}
              >
                {item?.skuCode}
              </Text>
            </TouchableOpacity>
          </View>

        ),
        quantity: item?.quantity,
        expiryDate: moment(item?.expiryDate).format('DD/MM/YYYY'),
        invoiceNumber: item?.invoiceNumber,
        pts: getFormattedAmount(Number(item?.pts)),
        category: (
          <Text
            style={{
              color: item?.category === 'Expired'
                ? theme.status.danger
                : theme.status.default
            }}
          >
            {item?.category}
          </Text>
        ),
        cfaType: item?.cfaType,
        cfaRemarks: item?.cfaRemarks
      }
    })
  }



  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate,
  );
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  textWrapper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
})
export default ReturnsDetailsList;
