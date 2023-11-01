import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import _, { max } from 'lodash';
import React, { useContext, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

/* eslint-disable-next-line */
export interface DetailsSummaryWrapperProps {
  data: { upper: SummaryItem[]; middle: SummaryItem[]; lower: SummaryItem[] };
  divider: {
    level1: boolean;
    level2: boolean;
  };
  displayItem: (item: SummaryItem) => JSX.Element;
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
}) => {
  const { theme } = useContext(ThemeContext);

  const count = useMemo(
    () => max(Object.values(data).map((row) => row.length)) || 1,
    [data]
  );

  const [width, setWidth] = useState(0);

  const itemWidth = useMemo(
    () => max([width / (count + 0.25), 200]) || 200,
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
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        paddingVertical: 10,
        paddingHorizontal: 8,
      }}
    >
      <ScrollView horizontal={true}>
        {width === 0 ? (
          <LoadingSpinner size={'small'} containerStyle={{ flex: 1 }} />
        ) : (
          <View>
            {displayRow(data.upper)}
            {showDivider(divider.level1)}
            {displayRow(data.middle)}
            {showDivider(divider.level2)}
            {displayRow(data.lower)}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default DetailsSummaryWrapper;
