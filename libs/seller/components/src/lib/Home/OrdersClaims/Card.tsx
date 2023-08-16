//@ts-nocheck
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import React, { ReactChild, useContext } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import { ThemeContext, colors } from '@zonofi/shared';
import { ClaimEmptyState } from './ClaimEmptyStateView';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

interface CardProps {
  variant: CardVariants;
  orderClaimNumber: string;
  leftTag?: ReactChild;
  rightTag?: ReactChild;
  inlineTag?: boolean;
  banner?: {
    variant: BannerVariants;
    textLeft?: string;
    textRight?: string;
  };
  data: {
    heading: string;
    value: string | ReactChild;
    taxIncluded?: boolean;
  }[];
  footerVariant?: FooterVariants;
  footer: {
    heading?: string;
    value: string | ReactChild;
    color?: string;
    icon?: ReactChild;
  }[];
  isLoading?: boolean;
  isEmpty?: boolean;
  navigateToDetails: () => void;
  isClaim?: boolean;
}

export enum CardVariants {
  ORDERS = 'orders',
  CLAIMS = 'claims',
}

export enum BannerVariants {
  SUCCESS = 'success',
  FAILURE = 'failure',
  OTHER = 'other',
}

export enum FooterVariants {
  NORMAL = 'normal',
  FAILURE = 'failure',
}

export const Card: React.FC<CardProps> = ({
  variant,
  orderClaimNumber,
  leftTag,
  rightTag,
  inlineTag = true,
  banner,
  data,
  footer,
  footerVariant = FooterVariants.NORMAL,
  isLoading = false,
  isEmpty = false,
  navigateToDetails,
  isClaim = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const isPharma = useGetConnectedPOD() === 'pharmConnect';

  const renderHeader = (type) => {
    let headerLeft = '';
    let headerRight = '';

    if (type === CardVariants.ORDERS) {
      headerLeft = 'Latest Order';
      if (!isEmpty) {
        headerRight = 'Order Number';
      }
    } else if (type === CardVariants.CLAIMS) {
      headerLeft = isPharma ? 'Latest Return' : 'Latest Claim';
      if (!isEmpty) {
        headerRight = 'Claims Number';
      }
    }

    return (
      <View
        style={[
          styles.header,
          { backgroundColor: theme.orderClaims.header.background },
        ]}
      >
        <View>
          <Text
            style={[
              styles.headerLeft,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
          >
            {headerLeft}
          </Text>
          <View
            style={[
              styles.highLight,
              { backgroundColor: theme.highlight.teritiary },
            ]}
          />
          {leftTag}
        </View>
        <View>
          <Text
            style={[
              styles.title,
              styles.headingText,
              {
                textAlign: 'right',
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {headerRight}
          </Text>
          {inlineTag ? (
            <View style={styles.subHeaderRight}>
              <View>
                <Text
                  style={[
                    styles.headerRight,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                  onPress={navigateToDetails}
                >
                  {orderClaimNumber}
                </Text>
              </View>
              {rightTag}
            </View>
          ) : (
            <View style={{ alignItems: 'flex-end' }}>
              <Text
                style={[
                  styles.headerRight,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
                onPress={navigateToDetails}
              >
                {orderClaimNumber}
              </Text>
              {rightTag}
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderInfo = (
    heading: string,
    value: string | ReactChild,
    taxIncluded = false
  ) => {
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    return (
      <View style={styles.infoContainer}>
        <Text
          style={[
            styles.headingText,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {heading}
        </Text>
        {_.isString(value) ? (
          taxIncluded ? (
            <View style={styles.valueContainer}>
              <Text
                style={[
                  styles.valueText,
                  {
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {value}
              </Text>
              <Text
                style={[
                  styles.taxText,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                {' '}
                (Including Tax)
              </Text>
            </View>
          ) : (
            <Text
              style={[
                styles.valueText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.medium.fontFamily,
                },
              ]}
            >
              {value}
            </Text>
          )
        ) : (
          value
        )}
      </View>
    );
  };

  const getBannerColors = (type: BannerVariants) => {
    switch (type) {
      case BannerVariants.SUCCESS:
        return ['#00A66D', '#005337'];
      case BannerVariants.FAILURE:
        return ['#D95043', '#6D2822'];
      case BannerVariants.OTHER:
        return ['#4CA6D0', '#07567B'];
      default:
        return ['#000', '#000'];
    }
  };

  const renderFooter = (type: FooterVariants) => {
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    if (!_.isEmpty(footer)) {
      return (
        <View style={styles.footerRoot}>
          <View
            style={[
              styles.footer,
              {
                backgroundColor:
                  type === FooterVariants.FAILURE
                    ? '#392926'
                    : theme.linearGradient.primary,
                borderColor: theme.graphs.footer,
              },
            ]}
          >
            {footer.length === 1 ? (
              _.isUndefined(footer[0].icon) ? (
                <View>
                  <Text
                    style={[
                      styles.ordersFooterHeading,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.light.fontFamily,
                      },
                    ]}
                  >
                    {footer[0].heading}
                  </Text>
                  <Text
                    style={[
                      styles.ordersFooterContent,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.medium.fontFamily,
                      },
                    ]}
                  >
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
                    <Text
                      style={[
                        styles.claimsFooterContent,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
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
                  <Text
                    style={[
                      styles.ordersFooterHeading,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.light.fontFamily,
                      },
                    ]}
                  >
                    {footer[0].heading}
                  </Text>
                  <Text
                    style={[
                      styles.ordersFooterContent,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.medium.fontFamily,
                      },
                    ]}
                  >
                    {footer[0].value}
                  </Text>
                </View>
                <Icon
                  type={'antdesign'}
                  name="arrowright"
                  color={theme.text.primary}
                  size={18}
                />
                <View>
                  <Text
                    style={[
                      styles.ordersFooterHeading,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.light.fontFamily,
                      },
                    ]}
                  >
                    {footer[1].heading}
                  </Text>
                  {_.isString(footer[1].value) ? (
                    <Text
                      style={[
                        [
                          styles.ordersFooterContent,
                          {
                            color: theme.text.primary,
                            fontFamily: theme.fontConfig.medium.fontFamily,
                          },
                        ],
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
        </View>
      );
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.orderClaims.card.background,
          borderColor: theme.orderClaims.card.border,
        },
      ]}
    >
      {renderHeader(variant)}
      {/* {!_.isUndefined(banner) && (
        <LinearGradient
          colors={getBannerColors(banner.variant)}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={styles.bannerStyle}
        >
          <Text style={[styles.bannerText]}>
            {banner.textLeft}
          </Text>
          {banner.textRight && (
            <Text
              style={[
                styles.bannerText,
                {
                  
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              {banner.textRight}
            </Text>
          )}
        </LinearGradient>
      )} */}
      {isEmpty ? (
        isClaim ? (
          <ClaimEmptyState />
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At this moment, there is no data.'}
            />
          </View>
        )
      ) : (
        <View style={styles.detailsRoot}>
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
              color="#9295A5"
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
    borderRadius: 6,
    width: '49%',
    height: '100%',
    borderWidth: 1,
  },
  header: {
    width: '100%',
    minHeight: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  headerLeft: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  highLight: {
    marginTop: '3%',
    height: 2,
  },
  headerRight: {
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 14,
    paddingRight: 5,
  },
  title: {
    opacity: 0.8,
  },
  info: {
    textDecorationLine: 'underline',
  },
  detailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    width: '100%',
    minHeight: 100,
    marginTop: 'auto',
  },
  detailsColumn: {
    width: '40%',
    justifyContent: 'space-around',
    height: '100%',
  },
  headingText: {
    fontSize: 12,
    opacity: 0.7,
  },
  valueText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  footer: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingVertical: 10,
  },
  bannerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 25,
    paddingHorizontal: 15,
  },
  bannerText: {
    fontSize: 10,
    color: colors.white.color,
  },
  subHeaderRight: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    paddingTop: '1%',
  },
  ordersFooterHeading: {
    fontSize: 10,
    opacity: 0.7,
  },
  ordersFooterContent: {
    fontWeight: 'bold',
    fontSize: 14,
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
    fontSize: 12,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  taxText: {
    fontSize: 8,
    fontWeight: '100',
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    paddingBottom: 15,
  },
  footerRoot: {
    width: '100%',
    paddingHorizontal: 15,
    minHeight: 50,
    marginBottom: 'auto',
  },
  detailsRoot: {
    flex: 1,
  },
});
