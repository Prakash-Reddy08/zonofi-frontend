import { fontConfig, colors } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';

interface DividerSplitDataItemProps {
  primaryHeader: string;
  primaryContent: string;
  primaryContentLoading?: boolean;
  primaryContentColor?: string;
  secondaryHeader: string;
  secondaryContent: string;
  secondaryContentLoading?: boolean;
  secondaryContentColor?: string;
  dividerColor: string;
}
export const DividerSplitDataItem: React.FC<DividerSplitDataItemProps> = ({
  dividerColor,
  primaryContent,
  primaryContentLoading = false,
  primaryContentColor = colors.white.color,
  primaryHeader,
  secondaryContent,
  secondaryContentLoading = false,
  secondaryContentColor = colors.white.color,
  secondaryHeader,
}) => {
  const primaryContentRef = React.useRef<ShimmerTextRefObject>(null);
  const secondaryContentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!primaryContentLoading) {
        primaryContentRef.current?.show();
      } else {
        primaryContentRef.current?.hide();
      }

      if (!secondaryContentLoading) {
        secondaryContentRef.current?.show();
      } else {
        secondaryContentRef.current?.hide();
      }
    }, 800);
  }, [primaryContentLoading, secondaryContentLoading]);
  return (
    <View style={styles.container}>
      <View style={styles.paddingV}>
        <Text style={styles.header}>{primaryHeader}</Text>
        <ShimmerText
          ref={primaryContentRef}
          width={wvp(55)}
          text={primaryContent}
          textStyle={[styles.content, { color: primaryContentColor }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      </View>
      <Divider
        style={[styles.verticalDivider, { backgroundColor: dividerColor }]}
      />
      <View style={styles.paddingV}>
        <Text style={styles.header}>{secondaryHeader}</Text>
        <ShimmerText
          ref={secondaryContentRef}
          width={wvp(55)}
          text={secondaryContent}
          textStyle={[styles.content, { color: secondaryContentColor }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  content: {
    ...fontConfig.default.semiBold,
    fontSize: 18,
    flexShrink: 1,
    marginHorizontal: wvp(12),
  },
  paddingV: {
    paddingVertical: hvp(8),
    alignItems: 'center',
    flex: 1,
  },
  verticalDivider: {
    width: 0.4,
    height: hvp(30),
    color: colors.manatee.opacity20,
  },
});
