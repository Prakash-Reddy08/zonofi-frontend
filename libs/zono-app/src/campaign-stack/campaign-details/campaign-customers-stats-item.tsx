import React, { useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { Strings } from '../../locales';
import { CampaignCustomerWithStat } from '../../types';
import { SVGS } from '../../assets';

interface CampaignCustomersStatsItemProps {
  customer: CampaignCustomerWithStat;
  rowScrollRefs: React.MutableRefObject<Map<string, ScrollView>>;
  onRowScroll: (x: number) => void;
}

export const CampaignCustomersStatsItem: React.FC<
  CampaignCustomersStatsItemProps
> = ({ customer, rowScrollRefs, onRowScroll }) => {
  const rowRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (rowRef.current) {
      rowScrollRefs.current.set(customer.id, rowRef.current);
    }
    return () => {
      rowScrollRefs.current.delete(customer.id);
    };
  }, [customer.id]);

  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.gap8,
          { width: ACTUAL_WIDTH * 0.5 },
        ]}
      >
        <Avatar
          id={customer.id}
          title={customer.customerInfo.name}
          styles={{ marginHorizontal: 0 }}
          size={32}
          labelStyles={{ fontSize: 12 }}
        />

        {/* Text container */}
        <View style={[globalStyles.flex1, { maxWidth: ACTUAL_WIDTH * 0.4 }]}>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].phantomBlack },
            ]}
            numberOfLines={1}
          >
            {customer.customerInfo.name}
          </Text>

          <View
            style={[globalStyles.flexRowAlCenter, globalStyles.flexShrink1]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.flexShrink1,
                { color: colors['lightTheme'].dimGray },
              ]}
              numberOfLines={1}
            >
              {customer.customerInfo.firmName}
            </Text>

            {customer.customerInfo.code && (
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.flexShrink1,
                  { color: colors['lightTheme'].dimGray },
                ]}
                numberOfLines={1}
              >
                {` ${Strings.DOT_SEPERATOR_M} ${customer.customerInfo.code}`}
              </Text>
            )}
          </View>
        </View>
      </View>

      <ScrollView
        ref={rowRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => onRowScroll(e.nativeEvent.contentOffset.x)}
        bounces={false}
        contentContainerStyle={[globalStyles.pV16]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.pH26,
            { gap: ACTUAL_WIDTH * 0.14 },
          ]}
        >
          {customer.stats.map((stat) =>
            stat.value ? (
              <SVGS.TickBlack key={stat.key} width={20} height={20} />
            ) : (
              <View
                key={stat.key}
                style={[
                  globalStyles.height1,
                  {
                    width: 6,
                    backgroundColor: colors['lightTheme'].black,
                  },
                ]}
              />
            )
          )}
        </View>
      </ScrollView>
    </View>
  );
};
