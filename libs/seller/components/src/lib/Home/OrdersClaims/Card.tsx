//@ts-nocheck
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import React, { ReactChild, useContext } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import { ThemeContext } from '@zonofi/shared';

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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderHeader = (type) => {
    let headerLeft = '';
    let headerRight = '';

    if (type === CardVariants.ORDERS) {
      headerLeft = 'Latest Orders';
      if (!isEmpty) {
        headerRight = 'ORDER NO';
      }
    } else if (type == CardVariants.CLAIMS) {
      headerLeft = 'Latest Claim';
      if (!isEmpty) {
        headerRight = 'CLAIMS NO';
      }
    }

    return (
      <View style={[styles.header, { backgroundColor: theme.graphs.header }]}>
        <View style={{ paddingLeft: '4%' }}>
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
        <View style={{ paddingRight: '4%', width: '50%' }}>
          <Text
            style={[
              styles.headerRight,
              styles.title,
              {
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
                    styles.info,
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
                  styles.info,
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
      <View>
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
                  { fontFamily: theme.fontConfig.regular.fontFamily },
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
      );
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.graphs.background }]}
    >
      {renderHeader(variant)}
      {!_.isUndefined(banner) && (
        <LinearGradient
          colors={getBannerColors(banner.variant)}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={styles.bannerStyle}
        >
          <Text style={[styles.bannerText, { color: theme.text.primary }]}>
            {banner.textLeft}
          </Text>
          {banner.textRight && (
            <Text
              style={[
                styles.bannerText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              {banner.textRight}
            </Text>
          )}
        </LinearGradient>
      )}
      {isEmpty ? (
        <View style={styles.emptyState}>
          <EmptyStateView
            link={SVGS.WarningSymbol}
            title={'At this moment, there is no data.'}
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
    // backgroundColor: '#1A1B23',
    borderRadius: 6,
    width: '49.2%',
    height: '100%',
    marginRight: '1.5%',
    paddingBottom: '1%',
  },
  header: {
    width: '100%',
    height: '20%',
    // backgroundColor: '#2D2F39',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: 'center',
  },
  headerLeft: {
    // color: theme.text.primary,
    // fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 16,
  },
  highLight: {
    height: 2,
    // backgroundColor: theme.text.primary,
    marginTop: '3%',
  },
  headerRight: {
    textAlign: 'right',
    fontSize: 12,
    // fontFamily: 'Fira Sans, Regular',
  },
  title: {
    letterSpacing: 1.2,
    // color: theme.text.primary,
    opacity: 0.8,
  },
  info: {
    // color: theme.text.primary,
    textDecorationLine: 'underline',
  },
  detailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
    width: '100%',
    height: '65%',
  },
  detailsColumn: {
    width: '40%',
    justifyContent: 'space-around',
    height: '100%',
  },
  headingText: {
    // fontFamily: 'Fira Sans, Light',
    fontSize: 12,
    // color: theme.text.primary,
    letterSpacing: 1.2,
    opacity: 0.7,
  },
  valueText: {
    // fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    // color: theme.text.primary,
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
    // borderColor: '#292A31',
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
    // fontFamily: 'Fira Sans',
    fontSize: 10,
    // color: '#FFF',
  },
  subHeaderRight: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    paddingTop: '1%',
  },
  ordersFooterHeading: {
    // fontFamily: 'Fira Sans, Light',
    fontSize: 10,
    // color: theme.text.primary,
    opacity: 0.7,
    letterSpacing: 1,
  },
  ordersFooterContent: {
    // fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    // color: theme.text.primary,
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
    // fontFamily: 'Fira Sans',
    fontSize: 12,
    // color: '#fff'
  },
  valueContainer: { flexDirection: 'row', alignItems: 'baseline' },
  taxText: {
    // fontFamily: 'Fira Sans',
    fontSize: 8,
    fontWeight: '100',
    // color: '#fff',
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
});
