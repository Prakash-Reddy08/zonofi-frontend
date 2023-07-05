import React, { useEffect, useState } from 'react';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import { FlatList, View } from 'react-native';
import CartCard from '../cart-card/cart-card';
import { POLineData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface GroupedDataAccordionProps {
  data: POLineData[];
  selectedTab: number,
  poFileId: string;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => { id: string; name: string; subRows: any[] }[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
  poFileId,
  getGroupedLineData,
  selectedTab,
}) => {
  const [groupedData, setGroupedData] = useState<
    { id: string; name: string; subRows: any[] }[]
  >([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  let segment = 'CFA';

  if (!_.isEmpty(data[0]?.CFAId)) {
    segment = 'CFA';
  } else {
    segment = 'DIV';
  }

  useEffect(() => {
    const newGroupedData = getGroupedLineData(
      data ?? [],
      segment,
      'mini',
      poFileId
    );
    setGroupedData(newGroupedData);
    setExpandedIds(newGroupedData.map((_x, i) => i));
  }, [data]);

  const displayData: AccordionItem[] = groupedData.map((item, index) => {
    return {
      title: (
        <CartGroupHeader
          title={item.name}
          skuCount={item.subRows.length}
          expanded={expandedIds.includes(index)}
          segment={segment}
          item={data[index]}
          poFileId={poFileId}
          data={data} 
          selectedTab={selectedTab}        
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
            data={item.subRows}
            renderItem={({ item, index }) => (
              <CartCard index={index} data={item} />
            )}
          />
        </View>
      ),
    };
  });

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
