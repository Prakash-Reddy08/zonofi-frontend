import React from 'react';
import { DetailsItem, DetailsItemProps } from './details-item';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { Text } from './text';

interface DetailsItemListProps {
  list: DetailsItemProps[];
  separator: string;
  showAtLast?: boolean;
}

export const DetailsItemList: React.FC<DetailsItemListProps> = ({
  list,
  separator,
  showAtLast = false,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.mV2]}>
      {list.map(({ header, value, headerColor, valueColor }, index) => (
        <>
          <DetailsItem
            header={header}
            value={value}
            headerColor={headerColor}
            valueColor={valueColor}
          />
          {(showAtLast || index !== list.length - 1) && (
            <Text
              style={[
                globalStyles.ttHovesBold10,
                globalStyles.pH8,
                {
                  color: headerColor,
                },
              ]}
            >
              {separator}
            </Text>
          )}
        </>
      ))}
    </View>
  );
};
