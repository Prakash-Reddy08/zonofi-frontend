/* eslint-disable-next-line */
import React, { ReactChild } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import {
  SellerCardBanner,
  SellerCardFooter,
  Strings,
  SellerCardVariants,
} from '@zonofi/helpers';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import { EmptyStateView } from '@zonofi/seller-home-stack';
import { Divider } from 'react-native-paper';

export interface OrdersClaimsCardProps {
  variant: SellerCardVariants;
  orderClaimNumber: string;
  leftTag?: ReactChild;
  rightTag?: ReactChild;
  inlineTag?: boolean;
  banner?: {
    variant: SellerCardBanner;
    textLeft?: string;
    textRight?: string;
  };
  data: {
    heading: string;
    value: string | ReactChild;
    taxIncluded?: boolean;
  }[];
  footerVariant?: SellerCardFooter;
  footer: {
    heading?: string;
    value: string | ReactChild;
    color?: string;
    icon?: ReactChild;
  }[];
  isLoading?: boolean;
  isEmpty?: boolean;
  // navigateToDetails: () => void;
}

export const OrdersClaimsCard: React.FC<OrdersClaimsCardProps> = ({
  variant,
  orderClaimNumber,
  leftTag,
  rightTag,
  inlineTag = true,
  banner,
  data,
  footer,
  footerVariant = SellerCardFooter.NORMAL,
  isLoading = false,
  isEmpty = false,
  // navigateToDetails,
}) => {
  const renderHeader = (type: SellerCardVariants) => {
    let headerLeft = '';
    let headerRight = '';

    if (type === SellerCardVariants.ORDERS) {
      headerLeft = 'Latest Orders';
      if (!isEmpty) {
        headerRight = 'ORDER NO';
      }
    } else if (type == SellerCardVariants.CLAIMS) {
      headerLeft = 'Latest Claim';
      if (!isEmpty) {
        headerRight = 'CLAIMS NO';
      }
    }

    return (
      <>
        <View style={styles.header}>
          {/* <View style={{ paddingLeft: '4%' }}>
          <Text style={styles.headerLeft}>{headerLeft}</Text>
          <View style={styles.highLight} />
          {leftTag}
        </View> */}
          <View style={{ width: '100%', paddingHorizontal: wp(2) }}>
            {/* <Text style={[styles.headerRight, { letterSpacing: 1.2 }]}>
            {headerRight}
          </Text> */}
            {inlineTag ? (
              <View style={styles.subHeaderRight}>
                <View>
                  <Text
                    style={styles.headerRight}
                    // onPress={navigateToDetails}
                  >
                    {orderClaimNumber}
                  </Text>
                </View>
                {rightTag}
              </View>
            ) : (
              <View style={{ alignItems: 'flex-end' }}>
                <Text
                  style={styles.headerRight}
                  // onPress={navigateToDetails}
                >
                  {orderClaimNumber}
                </Text>
                {rightTag}
              </View>
            )}
          </View>
        </View>
        <Divider style={styles.divider} />
      </>
    );
  };

  const renderInfo = (
    heading: string,
    value: string | ReactChild,
    taxIncluded = false
  ) => {
    return (
      <View>
        <Text style={styles.headingText}>{heading}</Text>
        {_.isString(value) ? (
          taxIncluded ? (
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>{value}</Text>
              <Text style={styles.taxText}> (Including Tax)</Text>
            </View>
          ) : (
            <Text style={styles.valueText}>{value}</Text>
          )
        ) : (
          value
        )}
      </View>
    );
  };

  const getBannerColors = (type: SellerCardBanner) => {
    switch (type) {
      case SellerCardBanner.SUCCESS:
        return [colors.Jade.color, colors.castletonGreen.color];
      case SellerCardBanner.FAILURE:
        return [colors.darkCoral.color, colors.liver.color];
      case SellerCardBanner.OTHER:
        return [colors.maximumBlue.color, colors.blueSapphire.color];
      default:
        return [colors.black.color, colors.black.color];
    }
  };

  const renderFooter = (type: SellerCardFooter) => {
    if (!_.isEmpty(footer)) {
      return (
        <View
          style={[
            styles.footer,
            {
              backgroundColor:
                type === SellerCardFooter.FAILURE
                  ? colors.cola.color
                  : colors.manatee.opacity10,
            },
          ]}
        >
          {footer.length === 1 ? (
            _.isUndefined(footer[0].icon) ? (
              <View>
                <Text style={styles.ordersFooterHeading}>
                  {footer[0].heading}
                </Text>
                <Text style={styles.ordersFooterContent}>
                  {footer[0].value}
                </Text>
              </View>
            ) : (
              <View style={styles.claimsFooterContainer}>
                <View
                  style={{
                    width: '10%',
                    justifyContent: 'center',
                  }}
                >
                  {footer[0].icon}
                </View>
                {_.isString(footer[0].value) ? (
                  <Text style={styles.claimsFooterContent}>
                    {footer[0].value}
                  </Text>
                ) : (
                  footer[0].value
                )}
              </View>
            )
          ) : (
            <View style={styles.orderFooterContainer}>
              <View>
                <Text style={styles.ordersFooterHeading}>
                  {footer[0].heading}
                </Text>
                <Text style={styles.ordersFooterContent}>
                  {footer[0].value}
                </Text>
              </View>
              <Icon
                type="antdesign"
                name="arrowright"
                color={colors.white.color}
                size={18}
              />
              <View>
                <Text style={styles.ordersFooterHeading}>
                  {footer[1].heading}
                </Text>
                {_.isString(footer[1].value) ? (
                  <Text
                    style={[
                      styles.ordersFooterContent,
                      !_.isUndefined(footer[1].color) && {
                        color: footer[1].color,
                      },
                    ]}
                  >
                    {footer[1].value}
                  </Text>
                ) : (
                  footer[1].value
                )}
              </View>
            </View>
          )}
        </View>
      );
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: _.isUndefined(banner) ? hp(0.5) : hp(3) },
      ]}
    >
      {renderHeader(variant)}
      {!_.isUndefined(banner) && (
        <LinearGradient
          colors={getBannerColors(banner.variant)}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={styles.bannerStyle}
        >
          <Text style={styles.bannerText}>{banner.textLeft}</Text>
          {banner.textRight && (
            <Text style={styles.bannerText}>{banner.textRight}</Text>
          )}
        </LinearGradient>
      )}
      {isEmpty ? (
        <View style={styles.emptyState}>
          <EmptyStateView
          // link={SVGS.WarningSymbol}
          // title={'At this moment, there is no data.'}
          />
        </View>
      ) : (
        <View
          style={{
            justifyContent: 'space-between',
            height: _.isUndefined(banner) ? '80%' : '74%',
          }}
        >
          {!isLoading ? (
            <View style={styles.detailsContainer}>
              <View style={styles.detailsColumn}>
                {renderInfo(data[0]?.heading, data[0]?.value)}
                {renderInfo(
                  data[1]?.heading,
                  data[1]?.value,
                  !_.isUndefined(data[1]?.taxIncluded && data[1]?.taxIncluded)
                )}
              </View>
              <View style={styles.detailsColumn}>
                {renderInfo(data[2]?.heading, data[2]?.value)}
                {renderInfo(data[3]?.heading, data[3]?.value)}
              </View>
            </View>
          ) : (
            <ActivityIndicator
              color={colors.manatee.color}
              size={'large'}
              style={{
                height: '9.25vh',
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          )}
          {renderFooter(footerVariant)}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    borderRadius: 6,
    marginRight: '1.5%',
    marginTop: hp(1.5),
  },
  header: {
    height: wp(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: 'center',
  },
  headerLeft: {
    color: colors.white.color,
    ...fontConfig.default.medium,
    fontSize: 16,
  },
  highLight: {
    height: 2,
    backgroundColor: colors.white.color,
    marginTop: '3%',
  },
  headerRight: {
    color: colors.metallicSilver.color2,
    fontSize: 14,
    ...fontConfig.default.regular,
  },
  detailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    paddingVertical: wp(2),
    height: hp(16),
  },
  detailsColumn: {
    width: wp(40),
    justifyContent: 'space-around',
    height: hp(14),
  },
  headingText: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.color2,
    letterSpacing: 1.2,
  },
  valueText: {
    ...fontConfig.default.medium,
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.white.color,
  },
  footer: {
    width: '92%',
    minHeight: '20%',
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: '2%',
    borderColor: colors.manatee.opacity10,
    paddingVertical: '1%',
  },
  bannerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
  },
  bannerText: {
    ...fontConfig.default.regular,
    fontSize: 10,
    color: colors.white.color,
  },
  subHeaderRight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ordersFooterHeading: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.color2,
    opacity: 0.7,
    letterSpacing: 1,
  },
  ordersFooterContent: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
  orderFooterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: '2%',
  },
  claimsFooterContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: '5%',
    paddingVertical: '2%',
  },
  claimsFooterContent: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
  },
  valueContainer: { flexDirection: 'row', alignItems: 'baseline' },
  taxText: {
    ...fontConfig.default.regular,
    fontSize: 8,
    fontWeight: '100',
    color: colors.white.color,
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
  },
});
