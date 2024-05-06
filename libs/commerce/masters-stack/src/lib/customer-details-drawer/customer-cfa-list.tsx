import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import { colors, LoadingSpinner } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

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
  const [showDivisions, setShowDivisions] = useState(0);

  return (
    <View style={{ maxHeight: '85%', padding: 20, paddingRight: 5 }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View
          // @ts-ignore
          style={{
            overflow: 'scroll',
            maxHeight: '80vh',
            paddingRight: 10,
            paddingBottom: 50,
          }}
        >
          {data?.length > 0 ? (
            data?.map((i, index) => (
              <DivisionComponent
                index={index}
                data={i}
                showDivisions={showDivisions}
                setShowDivisions={setShowDivisions}
              />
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

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
