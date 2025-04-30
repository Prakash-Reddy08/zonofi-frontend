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
  updateSelectedCfaDivisionDetails: (
    updateCfaDivision: any,
    cfaCode: string
  ) => void;
}

export const CustomerCfaList: React.FC<CustomerCfaListProps> = ({
  data,
  isLoading,
  type,
  updateSelectedCfaDivisionDetails,
}) => {
  const [showDivisions, setShowDivisions] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <View
      style={{
        padding: 0,
        backgroundColor: '#ECF0F4',
        height: '100%',
        borderTopWidth: 1,
        borderColor: '#d9d9d9',
      }}
    >
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View
          // @ts-ignore
          style={{
            overflow: 'scroll',
            maxHeight: '80vh',
            padding: 16,
          }}
        >
          {data?.length > 0 ? (
            data?.map((i, index) => (
              <DivisionComponent
                index={index}
                data={i}
                showDivisions={showDivisions}
                setShowDivisions={setShowDivisions}
                expandedIndex={expandedIndex}
                setExpandedIndex={setExpandedIndex}
                updateSelectedCfaDivisionDetails={
                  updateSelectedCfaDivisionDetails
                }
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
