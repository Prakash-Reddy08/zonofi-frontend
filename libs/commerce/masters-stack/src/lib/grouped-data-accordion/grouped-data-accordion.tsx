import React, { useEffect, useState } from 'react';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import { FlatList, View } from 'react-native';
import CartCard from '../cart-card/cart-card';
import { CartPOFileDisplayData, POLineData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface GroupedDataAccordionProps {
  data: POLineData[];
  selectedTab: number;
  poFileId: string;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
  poFileId,
  getGroupedLineData,
  selectedTab,
}) => {
  const [groupedData, setGroupedData] = useState<
    {
      id: string;
      name: string;
      split: string;
      subRows: CartPOFileDisplayData[];
    }[]
  >([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const divisionGroup: POLineData[] = [], cfaGroup: POLineData[] = [], discardedGroup: POLineData[] = [];

  data.forEach(x => {
    const isCFAValid = !_.isNil(x.CFA) && !_.isEmpty(x.CFA);
    const isDivisionValid = !_.isNil(x.divisionName) && !_.isEmpty(x.divisionName);
    if (isCFAValid) {
      cfaGroup.push(x);
    } else if (isDivisionValid) {
      divisionGroup.push(x);
    } else {
      discardedGroup.push(x);
    }
  });


  data.forEach(x => {
    const isCFAValid = !(_.isNull(x.CFA) || _.isEmpty(x.CFA));
    const isDivisionValid = !(_.isNull(x.divisionName) || _.isEmpty(x.divisionName));

    if (isCFAValid && isDivisionValid) {
      divisionGroup.push(x);
      cfaGroup.push(x);
    } else if (isCFAValid) {
      cfaGroup.push(x);
    } else if (isDivisionValid) {
      divisionGroup.push(x);
    } else {
      discardedGroup.push(x);
    }
  });


  useEffect(() => {
    const divisionGroupedData = getGroupedLineData(
      divisionGroup,
      'DIV',
      'mini',
      poFileId
    ).map((x) => {
      return { ...x, split: 'DIV' };
    });
    const cfaGroupedData = getGroupedLineData(
      cfaGroup,
      'CFA',
      'mini',
      poFileId
    ).map((x) => {
      return { ...x, split: 'CFA' };
    });

    const discardedGroupData = getGroupedLineData(
      discardedGroup,
      'TBD',
      'mini',
      poFileId
    ).map((x) => {
      return { ...x, split: 'TBD' };
    });
    setGroupedData([...divisionGroupedData, ...cfaGroupedData, ...discardedGroupData]);

    setExpandedIds(
      [...divisionGroupedData, ...cfaGroupedData, ...discardedGroupData].map((_x, i) => i)
    );
  }, [data]);

  const displayData: AccordionItem[] = groupedData.map((item, index) => {
    return {
      title: (
        <CartGroupHeader
          title={item.name}
          skuCount={item.subRows.length}
          expanded={expandedIds.includes(index)}
          segment={item.split}
          item={data[index]}
          poFileId={poFileId}
          data={item.subRows}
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
            nestedScrollEnabled={true}
            scrollEnabled={true}
            bounces={false}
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
