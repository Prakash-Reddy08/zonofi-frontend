import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { Avatar } from '../../../../../shared/src/lib/avatar/avatar';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput, shadow } from 'react-native-paper';


import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import DivisionComponent from './customer-cfa-division';
/* eslint-disable-next-line */
export interface CustomerCfaListProps {
  data: Cfa[];
  isLoading: boolean;
  type: string;
}

export const CustomerCfaList: React.FC<CustomerCfaListProps> = ({
  data,
  isLoading,
  type,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [value, setValue] = useState('');
  const [showDivisions, setShowDivisions] = useState(0);

  return (
    <View style={{ flex: 1, maxHeight: '85%', marginLeft: '3%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View style={{ overflow: 'scroll', maxHeight: '80vh' }}>
          {data?.length > 0 ? (
            data?.map((i, index) => (
              <DivisionComponent index={index} data={i} showDivisions={showDivisions} setShowDivisions={setShowDivisions}/>
            ))
          ) : (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '50%',
              }}
            >
              <EmptyView
                image={SVGS.NoCFA}
                header={`No CFAs are linked to the ${type}`}
                subHeader={''}
                action={{ text: 'Clear search', function: () => {} }}
              />
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.labelColor.grey,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default CustomerCfaList;
