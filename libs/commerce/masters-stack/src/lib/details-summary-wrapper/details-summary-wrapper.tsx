import { LoadingSpinner, ThemeContext, colors } from '@zonofi/shared';
import _, { max } from 'lodash';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface DetailsSummaryWrapperProps {
  data: { upper: SummaryItem[]; middle: SummaryItem[]; lower: SummaryItem[] };
  divider: {
    level1: boolean;
    level2: boolean;
  };
  displayItem: (item: SummaryItem) => JSX.Element;
  containerWidth?: number;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string | JSX.Element;
  color?: string;
  underline?: boolean;
  bold?: boolean;
}

export const DetailsSummaryWrapper: React.FC<DetailsSummaryWrapperProps> = ({
  data,
  divider,
  displayItem,
  containerWidth = 200,
}) => {
  const { theme } = useContext(ThemeContext);

  const count = useMemo(
    () => max(Object.values(data).map((row) => row.length)) || 1,
    [data]
  );

  const [width, setWidth] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const itemWidth = useMemo(
    () => max([width / (count + 0.25), containerWidth]) || 200,
    [width, count]
  );

  const showDivider = (show: boolean) =>
    show ? (
      <View
        style={{
          height: 1,
          backgroundColor: theme.table.highlight,
          marginVertical: 6,
          marginHorizontal: 10,
        }}
      />
    ) : (
      <View />
    );

  const displayRow = (data: SummaryItem[]) => {
    if (_.isEmpty(data)) return null;
    return (
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        {data.map((item) => (
          <View style={{ width: itemWidth }}>{displayItem(item)}</View>
        ))}
      </View>
    );
  };

  return (
    <View
      // @ts-ignore
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        paddingVertical: 10,
        paddingHorizontal: 8,
        flexDirection: 'row',
        maxWidth: '110vw',
      }}
    >
      <View
        style={{ flex: 1, overflow: 'scroll' }}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      >
        {displayRow(data.upper)}
        {showMore ? (
          <>
            {showDivider(divider.level1)}
            {displayRow(data.middle)}
            {showDivider(divider.level2)}
            {displayRow(data.lower)}
          </>
        ) : null}
      </View>

      <TouchableOpacity
        onPress={() => setShowMore(!showMore)}
        style={{
          minWidth: 30,
          maxWidth: 30,
          alignItems: 'flex-start',
          justifyContent: 'center',
          marginLeft: 10,
        }}
      >
        <Icon
          type={'entypo'}
          name={showMore ? 'chevron-thin-up' : 'chevron-thin-down'}
          color={colors.cyanAzure.color}
          size={20}
        />
      </TouchableOpacity>
    </View>
  );
};

export default DetailsSummaryWrapper;
