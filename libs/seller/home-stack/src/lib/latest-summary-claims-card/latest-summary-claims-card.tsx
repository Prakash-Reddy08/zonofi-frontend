import { EmptyCheckWrapper, LoadingSpinner, Strings } from '@zonofi/shared';
import { colors, fontConfig, Tag, Z_SVGS } from '@zonofi/seller-design-system';
import { useLazyGetLatestClaimQuery } from '@zonofi/seller-rtk-store';
import {
  ClaimStatus,
  getFormattedAmount,
  getFormattedDate,
  StatusVariants,
} from '@zonofi/seller-utilities';
import {
  HeaderSubheader,
  heightPercentageToDPBoundsViewPort as hvp,
  titleTruncate,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { areNil, ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface LatestSummaryClaimsCardProps {
  principalWorkspaceId: string;
  principalInviteId: string;
  navigate: (claimId?: string) => void;
  loading?: boolean;
}

export const LatestSummaryClaimsCard: React.FC<
  LatestSummaryClaimsCardProps
> = ({ principalWorkspaceId, principalInviteId, navigate, loading }) => {
  const [fetch, response] = useLazyGetLatestClaimQuery();

  React.useEffect(() => {
    if (!areNil([principalWorkspaceId, principalInviteId])) {
      fetch({
        sellerWorkspaceId: principalWorkspaceId,
        customerId: principalInviteId,
        requestedTotalItems: 1,
      });
    }
  }, [principalWorkspaceId, principalInviteId]);

  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    // setTimeout(() => {
    if (!loading) {
      contentRef.current?.show();
    } else {
      contentRef.current?.hide();
    }
    // }, 800);
  }, [loading]);

  const getStatusTag = (type: string) => {
    switch (type) {
      case ClaimStatus.INITIATED:
        return (
          <Tag variant={StatusVariants.SUCCESS} text={Strings.INITIATED} />
        );
      case ClaimStatus.DRAFT:
        return <Tag variant={StatusVariants.SUCCESS} text={Strings.DRAFT} />;
      case ClaimStatus.SUBMITTED:
        return (
          <Tag variant={StatusVariants.WARNING} text={Strings.SUBMITTED} />
        );
      default:
        return null;
    }
  };

  const getClaimData = (type: string) => {
    return [
      {
        header: Strings.CLAIM_FOR,
        subHeader: `${response?.data?.claimMonth}, ${response?.data?.claimYear}`,
      },
      type === ClaimStatus.INITIATED
        ? {
            header: Strings.CREATED_DATE,
            subHeader: getFormattedDate(response?.data?.createdDate),
          }
        : type === ClaimStatus.DRAFT ||
          type === ClaimStatus.SUBMITTED ||
          type === ClaimStatus.CREDIT_NOTE_GEN
        ? {
            header: Strings.TOTAL_CLAIMED_AMOUNT,
            subHeader: (
              <Text style={styles.regularText}>
                {`${getFormattedAmount(
                  (response?.data?.claimedAmount ?? 0) +
                    (response?.data?.taxAmount ?? 0)
                )} `}
                <Text style={styles.includingTax}>{Strings.TAX_INCLUDED}</Text>
              </Text>
            ),
          }
        : {
            header: Strings.APPROVED_AMOUNT,
            subHeader: (
              <Text style={styles.regularText}>
                {`${getFormattedAmount(
                  (response?.data?.claimedAmount ?? 0) +
                    (response?.data?.taxAmount ?? 0)
                )} `}
                <Text style={styles.includingTax}>{Strings.TAX_INCLUDED}</Text>
              </Text>
            ),
          },
      type === ClaimStatus.INITIATED || type === ClaimStatus.DRAFT
        ? {
            header: Strings.TOTAL_ACTIVITIES,
            subHeader: response?.data?.activitiesCount?.totalActivities ?? 0,
          }
        : type === ClaimStatus.CREDIT_NOTE_GEN
        ? {
            header: Strings.CREDIT_NOTE_NO,
            subHeader: response?.data?.creditNoteNumber,
          }
        : {
            header: Strings.TOTAL_CLAIMED_ACTIVITIES,
            subHeader: response?.data?.activitiesCount?.claimedActivities,
          },
      type === ClaimStatus.INITIATED
        ? {
            header: Strings.TEAM_ACTIVITIES,
            subHeader: response?.data?.activitiesCount?.teamActivities,
          }
        : type === ClaimStatus.DRAFT
        ? {
            header: Strings.CLAIMED_ACTIVITIES,
            subHeader: response?.data?.activitiesCount?.claimedActivities,
          }
        : {
            header: Strings.GST_INVOICE_NO,
            subHeader: response?.data?.invoiceRefNumber ?? '-',
          },
    ];
  };

  const getTopCard = (type: string) => {
    switch (type) {
      case ClaimStatus.ABI_APPROVED:
        return (
          <LinearGradient
            colors={Object.values(colors.greenLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>{Strings.ABI_APPROVED}</Text>
            <Text style={styles.bannerText}>
              {Strings.APPROVED_ON.replace(
                'X',
                getFormattedDate(response?.data?.ABIApprovalDate, 'date-time')
              )}
            </Text>
          </LinearGradient>
        );
      case ClaimStatus.ABI_REJECTED:
        return (
          <LinearGradient
            colors={Object.values(colors.redLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>{Strings.ABI_REJECTED}</Text>
            <Text style={styles.bannerText}>
              {Strings.REJECTED_ON.replace(
                'X',
                getFormattedDate(
                  response?.data?.remarks[0]?.updatedDate,
                  'date-time'
                )
              )}
            </Text>
          </LinearGradient>
        );
      case ClaimStatus.FT_APPROVED:
        return (
          <LinearGradient
            colors={Object.values(colors.greenLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>{Strings.FT_APPROVED}</Text>
            <Text style={styles.bannerText}>
              {Strings.APPROVED_ON.replace(
                'X',
                getFormattedDate(response?.data?.validatedDate, 'date-time')
              )}
            </Text>
          </LinearGradient>
        );
      case ClaimStatus.FT_REJECTED:
        return (
          <LinearGradient
            colors={Object.values(colors.redLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>{Strings.FT_REJECTED}</Text>
            <Text style={styles.bannerText}>
              {Strings.REJECTED_ON.replace(
                'X',
                getFormattedDate(
                  response?.data?.remarks[0]?.updatedDate,
                  'date-time'
                )
              )}
            </Text>
          </LinearGradient>
        );
      case ClaimStatus.CREDIT_NOTE_GEN:
        return (
          <LinearGradient
            colors={Object.values(colors.blueLinearGradient)}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerStyle}
          >
            <Text style={styles.bannerText}>
              {Strings.CREDIT_NOTE_GENERATED}
            </Text>
            <Text style={styles.bannerText}>
              {Strings.GENERATED_ON.replace(
                'X',
                getFormattedDate(response?.data?.creditNoteDate, 'date-time')
              )}
            </Text>
          </LinearGradient>
        );

      default:
        return null;
    }
  };

  const getBottomCardData = (
    type: string
  ): {
    iconType: IconType;
    iconName: string;
    iconColor: string;
    message: string;
  } => {
    switch (type) {
      case ClaimStatus.INITIATED:
      case ClaimStatus.DRAFT:
        return {
          iconName: 'infocirlceo',
          iconType: 'antdesign',
          iconColor: colors.white.color,
          message: Strings.LAST_SUBMISSION_DATE.replace(
            'X',
            response?.data?.claimMonth
          ).replace(
            'Y',
            getFormattedDate(response?.data?.claimLockTime, 'short')
          ),
        };
      case ClaimStatus.SUBMITTED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.indianYellow.color,
          message: Strings.CLAIM_SUBMITTED.replace(
            'X',
            `${response?.data?.claimMonth} ${response?.data?.claimYear}`
          ).replace(
            'Y',
            getFormattedDate(
              response?.data?.remarks[0]?.updatedDate ?? '',
              'long'
            )
          ),
        };
      case ClaimStatus.ABI_APPROVED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.jade.color,
          message: _.isNull(response?.data?.irn) ? (
            <Text style={styles.submissionDateDisclaimer} numberOfLines={2}>
              {`${Strings.ABI_APPROVED_MSG}\n`}
              <Tag
                variant={StatusVariants.SUCCESS}
                text={Strings.GEN_EINVOICE}
              />
            </Text>
          ) : (
            Strings.EINVOICE_GENERATED.replace('X', response?.data?.irn)
          ),
        };
      case ClaimStatus.ABI_REJECTED:
        return {
          iconName: 'closecircleo',
          iconType: 'antdesign',
          iconColor: colors.venetianRed.color,
          message: Strings.ABI_REJECTED_MSG.replace(
            'X',
            getFormattedDate(response?.data?.remarks[0]?.updatedDate, 'long')
          ).replace('Y', response?.data?.remarks[0]?.remark ?? ' '),
        };
      case ClaimStatus.FT_APPROVED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.jade.color,
          message: Strings.FT_APPROVED_MSG.replace(
            'X',
            `${response?.data?.claimMonth} ${response?.data?.claimYear}`
          ).replace(
            'Y',
            getFormattedDate(response?.data?.remarks[0]?.updatedDate, 'long')
          ),
        };
      case ClaimStatus.FT_REJECTED:
        return {
          iconName: 'closecircleo',
          iconType: 'antdesign',
          iconColor: colors.venetianRed.color,
          message: Strings.FT_REJECTED_MSG.replace(
            'X',
            getFormattedDate(response?.data?.remarks[0]?.updatedDate, 'long')
          ).replace('Y', response?.data?.remarks[0]?.remark ?? ''),
        };
      case ClaimStatus.CREDIT_NOTE_GEN:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.maximumBlue.color,
          message: Strings.CREDIT_NOTE_MSG.replace(
            'X',
            getFormattedAmount(response?.data?.creditNoteAmount)
          ).replace(
            'Y',
            getFormattedDate(response?.data?.creditNoteDate, 'long-simple')
          ),
        };
      default:
        return {
          iconName: 'infocirlceo',
          iconType: 'antdesign',
          iconColor: colors.white.color,
          message: Strings.LAST_SUBMISSION_DATE.replace(
            'X',
            response?.data?.claimMonth
          ).replace(
            'Y',
            getFormattedDate(response?.data?.claimLockTime, 'short')
          ),
        };
    }
  };

  const claimData = getClaimData(response?.data?.status ?? '');
  const bottomCardData = getBottomCardData(response?.data?.status ?? '');

  return (
    <>
      {response?.isFetching ? (
        <LoadingSpinner size={'large'} containerStyle={styles.loadingSpinner} />
      ) : (
        <EmptyCheckWrapper
          Component={
            <TouchableOpacity
              onPress={() => navigate(response?.data?.id?.toString())}
              style={styles.container}
            >
              <View style={styles.headerRow}>
                <View style={{ flexDirection: 'row', marginLeft: wvp(11) }}>
                  <Text style={styles.claimsNo}>{Strings.CLAIM_NUMBER_X}</Text>
                  <Text style={[styles.claimsNo]}>
                    {titleTruncate(response?.data?.claimCode ?? '', 15)}
                  </Text>
                </View>
                {getStatusTag(response?.data?.status ?? '')}
              </View>
              <Divider style={styles.divider} />
              {getTopCard(response?.data?.status ?? '')}
              <View style={styles.row}>
                <View style={styles.HeaderSubheaderOne}>
                  <HeaderSubheader
                    header={claimData[0].header}
                    subHeader={claimData[0].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>

                <View style={styles.HeaderSubheaderTwo}>
                  <HeaderSubheader
                    header={claimData[2].header}
                    subHeader={claimData[2].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.HeaderSubheaderOne}>
                  <HeaderSubheader
                    header={claimData[1].header}
                    subHeader={claimData[1].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
                <View style={styles.HeaderSubheaderTwo}>
                  <HeaderSubheader
                    header={claimData[3].header}
                    subHeader={claimData[3].subHeader}
                    // loading={response?.isLoading}
                    loading={false}
                    headerFontConfig={styles.headerText}
                  />
                </View>
              </View>
              <View style={styles.card}>
                <Icon
                  name={bottomCardData.iconName}
                  type={bottomCardData.iconType}
                  color={bottomCardData.iconColor}
                  size={22}
                />
                {/* <ShimmerText
                  ref={contentRef}
                  width={wvp(144)}
                  text={bottomCardData.message}
                  textStyle={styles.submissionDateDisclaimer}
                /> */}
                <Text style={styles.submissionDateDisclaimer}>
                  {bottomCardData.message}
                </Text>
              </View>
            </TouchableOpacity>
          }
          check={_.isEmpty(response?.data)}
          emptyView={
            <View style={styles.emptyContainer}>
              <Z_SVGS.Warning
                //@ts-ignore
                height={40}
                width={70}
              />
              <Text style={styles.emptyText}>{Strings.NO_DATA}</Text>
            </View>
          }
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  HeaderSubheaderOne: {
    width: '50%',
  },
  HeaderSubheaderTwo: {
    width: '50%',
    alignItems: 'flex-start',
    paddingLeft: '8%',
  },
  container: {
    borderRadius: 6,
    backgroundColor: colors.darkGunmetal.primary,
    paddingVertical: 12,
  },
  headerRow: {
    flexDirection: 'row',
    marginRight: wvp(8),
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: wvp(10),
    paddingBottom: hvp(20),
  },
  card: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hvp(9),
    paddingHorizontal: wvp(10),
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 4,
    marginHorizontal: wvp(10),
  },
  claimsNo: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.metallicSilver.primaryShade,
  },
  underline: { borderBottomColor: 'white', borderBottomWidth: 1 },

  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginBottom: hvp(5),
    marginTop: hvp(5),
  },
  submissionDateDisclaimer: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
    paddingLeft: wvp(13),
  },
  bannerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wvp(5),
    paddingVertical: hvp(1),
    marginTop: -hvp(10),
    marginBottom: hvp(10),
  },
  bannerText: {
    ...fontConfig.default.regular,
    fontSize: 10,
    color: colors.white.color,
  },
  headerText: {
    ...fontConfig.default.medium,
    fontSize: 10,
    letterSpacing: 1,
  },
  loadingSpinner: {
    paddingVertical: hvp(80),
    paddingHorizontal: wvp(60),
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(20),
    height: hp(20),
  },
  emptyText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  includingTax: {
    ...fontConfig.default.regular,
    fontSize: 8,
    color: colors.white.color,
  },
});
