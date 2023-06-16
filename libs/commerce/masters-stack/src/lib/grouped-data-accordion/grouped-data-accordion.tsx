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
  const [groupedOrderData, setGroupedOrderData] = useState<
    [string, POLineData[]][]
  >([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  useEffect(() => {
    let temp: { [cfa: string]: POLineData[] } = {};
    data.map((x) => {
      const cfa = x.CFA;
      if (!temp[cfa]) {
        temp[cfa] = [];
      }
      temp[cfa].push(x);
    });
    const groupedData = Object.entries(temp);
    setGroupedOrderData(groupedData);
    setExpandedIds(groupedData.map((_x, i) => i));
  }, [data]);

  const displayData: AccordionItem[] = groupedOrderData.map(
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
