import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Text, View } from 'react-native';
import DivisionComponent from './customer-cfa-division';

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
  const { theme } = useContext(ThemeContext);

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
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              paddingVertical: 8,
            }}
          >
            <SHARED_SVGS.InfoIconComponent />
            <Text
              style={[
                theme.fontConfig.regular,
                { color: theme.text.primary, fontSize: 12 },
              ]}
            >
              A parent location or operating unit that manages inventory,
              orders, or regional customer assignments.
            </Text>
          </View>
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

export default CustomerCfaList;
