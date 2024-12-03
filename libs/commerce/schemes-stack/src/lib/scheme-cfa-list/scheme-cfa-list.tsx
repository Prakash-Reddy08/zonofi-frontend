/* eslint-disable-next-line */
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { textInputValidate } from '@zonofi/common';
import { SchemeCfa, SchemeCfaData } from '@zonofi/seller-rtk-store';
import {
  UseTableConfigSelector,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  LoadingSpinner,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';

export interface SchemeCfaListProps {
  data: SchemeCfaData[];
  isLoading: boolean;
}

export const SchemeCfaList: React.FC<SchemeCfaListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  const [sortDirection, setSortDirection] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    if (value !== '') {
      let result = cfaDetails?.filter(
        (x) =>
          x?.supplierName?.toLowerCase()?.includes(value?.toLowerCase()) ||
          x?.cfaCode?.toLowerCase()?.includes(value?.toLowerCase())
      );
      setCfaDetails(result);
    } else {
      setCfaDetails(data);
    }
  }, [value]);

  const columnConfig = UseTableConfigSelector('SchemesCfa');

  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellDataMap = (List: SchemeCfaData[]) => {
    return List?.map((item) => {
      return {
        cfa: [item?.supplierName],
        code: item?.cfaCode,
      };
    });
  };

  return (
    <View style={{ flex: 1, maxHeight: '85%', margin: 12, gap: 12 }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View
            style={{
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              alignItems: 'center',
            }}
          >
            <Icon
              type={'feather'}
              name={'search'}
              size={20}
              style={{ marginRight: 10 }}
              color={colors.gray.primary}
            />
            <input
              value={value}
              onChange={(e) => {
                if (textInputValidate(e?.target?.value).success) {
                  setValue(e?.target?.value);
                }
              }}
              style={{
                width: '100%',
                ...theme.fontConfig.regular,
                border: 'none',
              }}
              placeholder="Search CFAs"
            />
          </View>
          {cfaDetails?.length === 0 ? (
            <EmptyView image={SVGS.NoCFA} header={'No CFAs'} subHeader={''} />
          ) : (
            <AllInclusiveTable
              columns={columnsSet}
              data={getRowCellDataMap(cfaDetails)}
            />
          )}
        </>
      )}
    </View>
  );
};

export default SchemeCfaList;
