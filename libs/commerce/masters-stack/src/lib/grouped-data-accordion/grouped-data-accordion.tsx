import React, { useEffect, useState } from 'react';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import CartCfaHeader from '../cart-cfa-header/cart-cfa-header';
import { FlatList, View } from 'react-native';
import CartCard from '../cart-card/cart-card';
import { POLineData } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface GroupedDataAccordionProps {
  data: POLineData[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
}) => {
  const [groupedData, setGroupedData] = useState<[string, POLineData[]][]>([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  useEffect(() => {
    const temp = data.reduce<{ [key: string]: POLineData[] }>((acc, x) => {
      const cfa = x.CFA;
      if (!acc[cfa]) {
        acc[cfa] = [];
      }
      acc[cfa].push(x);
      return acc;
    }, {});

    const newGroupedData = Object.entries(temp);
    setGroupedData(newGroupedData);
    setExpandedIds(newGroupedData.map((_x, i) => i));
  }, [data]);

  const displayData: AccordionItem[] = groupedData.map(
    ([key, value], index) => {
      return {
        title: (
          <CartCfaHeader
            cfaName={key}
            skuCount={value.length}
            expanded={expandedIds.includes(index)}
          />
        ),
        content: (
          <View
            style={{
              paddingVertical: 8,
              borderColor: colors.grey.color,
              borderTopRightRadius: 4,
              borderBottomLeftRadius: 4,
              borderBottomRightRadius: 4,
              borderWidth: 1,
            }}
          >
            <FlatList
              data={value}
              renderItem={({ item, index }) => (
                <CartCard index={index} data={item} />
              )}
            />
          </View>
        ),
      };
    }
  );

  return (
    <CustomAccordianList
      activeItem={expandedIds}
      setActiveItem={setExpandedIds}
      data={displayData}
      multi={true}
      borderless={true}
      verticalSpacing={6}
    />
  );
};

export default GroupedDataAccordion;
