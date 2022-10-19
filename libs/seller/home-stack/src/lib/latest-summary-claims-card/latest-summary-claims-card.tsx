import { ShimmerText } from '@zonofi/field-collection-design-system';
import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import { Claim, useGetLatestClaimQuery } from '@zonofi/seller-rtk-store';
import { ClaimStatus, StatusVariants } from '@zonofi/seller-utilities';
import {
  HeaderSubheader,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface LatestSummaryClaimsCardProps {}

export const LatestSummaryClaimsCard: React.FC<
  LatestSummaryClaimsCardProps
> = () => {
  const [claim, setClaim] = useState<Claim>();

  const { data, isLoading } = useGetLatestClaimQuery({
    sellerWorkspaceId: '7d31d883-2c7d-4b36-9101-0d74293aa5e3',
    customerId: '71aa0f31-00c2-4606-a29c-71f06524f6f1',
    requestedTotalItems: 1,
  });

  useEffect(() => {
    if (data) {
      setClaim(data[0]);
    }
  }, [data]);

  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  const getFormattedAmount = (amount: number) => {
    return Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString());
  };

  const getFormattedDate = (
    date: string,
    type?: 'short' | 'long' | 'date-time'
  ) => {
    switch (type) {
      case 'short':
        return moment(date).format('Do MMMM');
      case 'long':
        return moment(date).format('Do MMMM, YYYY');
      case 'date-time':
        return moment(date).format('DD MMM YYYY | hh:mm a');
      default:
        return moment(date).format('DD MMMM, YYYY');
    }
  };

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        contentRef.current?.show();
      } else {
        contentRef.current?.hide();
      }
    }, 800);
  }, [isLoading]);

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
        subHeader: `${claim?.claimMonth}, ${claim?.claimYear}`,
      },
      type === ClaimStatus.INITIATED
        ? {
            header: Strings.CREATED_DATE,
            subHeader: getFormattedDate(claim?.createdDate ?? ''),
          }
        : type === ClaimStatus.DRAFT ||
          type === ClaimStatus.SUBMITTED ||
          type === ClaimStatus.CREDIT_NOTE_GEN
        ? {
            header: Strings.TOTAL_CLAIMED_AMOUNT,
            subHeader: getFormattedAmount(
              (claim?.claimedAmount ?? 0) + (claim?.taxAmount ?? 0)
            ),
          }
        : {
            header: Strings.APPROVED_AMOUNT,
            subHeader: getFormattedAmount(
              (claim?.claimedAmount ?? 0) + (claim?.taxAmount ?? 0)
            ),
          },
      type === ClaimStatus.INITIATED || type === ClaimStatus.DRAFT
        ? {
            header: Strings.TOTAL_ACTIVITIES,
            subHeader: claim?.activitiesCount.totalActivities ?? 0,
          }
        : type === ClaimStatus.CREDIT_NOTE_GEN
        ? { header: Strings.CREDIT_NOTE_NO, subHeader: claim?.creditNoteNumber }
        : {
            header: Strings.TOTAL_CLAIMED_ACTIVITIES,
            subHeader: claim?.activitiesCount.claimedActivities,
          },
      type === ClaimStatus.INITIATED
        ? {
            header: Strings.TEAM_ACTIVITIES,
            subHeader: claim?.activitiesCount.teamActivities,
          }
        : type === ClaimStatus.DRAFT
        ? {
            header: Strings.CLAIMED_ACTIVITIES,
            subHeader: claim?.activitiesCount.claimedActivities,
          }
        : {
            header: Strings.GST_INVOICE_NO,
            subHeader: claim?.invoiceRefNumber ?? '-',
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
                getFormattedDate(claim?.ABIApprovalDate ?? '', 'date-time')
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
                  claim?.remarks[0]?.updatedDate ?? '',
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
                getFormattedDate(claim?.validatedDate ?? '', 'date-time')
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
                  claim?.remarks[0]?.updatedDate ?? '',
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
                getFormattedDate(claim?.creditNoteDate ?? '', 'date-time')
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
            claim?.claimMonth
          ).replace('Y', getFormattedDate(claim?.claimLockTime ?? '', 'short')),
        };
      case ClaimStatus.SUBMITTED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.indianYellow.color,
          message: Strings.CLAIM_SUBMITTED.replace(
            'X',
            `${claim?.claimMonth} ${claim?.claimYear}`
          ).replace(
            'Y',
            getFormattedDate(claim?.remarks[0]?.updatedDate ?? '', 'long')
          ),
        };
      case ClaimStatus.ABI_APPROVED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.jade.color,
          message: _.isNull(claim?.irn) ? (
            <Text style={styles.submissionDateDisclaimer} numberOfLines={2}>
              {`${Strings.ABI_APPROVED_MSG}\n`}
              <Tag
                variant={StatusVariants.SUCCESS}
                text={Strings.GEN_EINVOICE}
              />
            </Text>
          ) : (
            Strings.EINVOICE_GENERATED.replace('X', claim?.irn)
          ),
        };
      case ClaimStatus.ABI_REJECTED:
        return {
          iconName: 'closecircleo',
          iconType: 'antdesign',
          iconColor: colors.venetianRed.color,
          message: Strings.ABI_REJECTED_MSG.replace(
            'X',
            getFormattedDate(claim?.remarks[0]?.updatedDate ?? '', 'long')
          ).replace('Y', claim?.remarks[0]?.remark ?? ' '),
        };
      case ClaimStatus.FT_APPROVED:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.jade.color,
          message: Strings.FT_APPROVED_MSG.replace(
            'X',
            `${claim?.claimMonth} ${claim?.claimYear}`
          ).replace(
            'Y',
            getFormattedDate(claim?.remarks[0]?.updatedDate ?? '', 'long')
          ),
        };
      case ClaimStatus.FT_REJECTED:
        return {
          iconName: 'closecircleo',
          iconType: 'antdesign',
          iconColor: colors.venetianRed.color,
          message: Strings.FT_REJECTED_MSG.replace(
            'X',
            getFormattedDate(claim?.remarks[0]?.updatedDate ?? '', 'long')
          ).replace('Y', claim?.remarks[0]?.remark ?? ''),
        };
      case ClaimStatus.CREDIT_NOTE_GEN:
        return {
          iconName: 'check-circle',
          iconType: 'feather',
          iconColor: colors.maximumBlue.color,
          message: Strings.CREDIT_NOTE_MSG.replace(
            'X',
            getFormattedAmount(claim?.creditNoteAmount ?? 0)
          ).replace('Y', getFormattedDate(claim?.creditNoteDate, 'long')),
        };
      default:
        return {
          iconName: 'infocirlceo',
          iconType: 'antdesign',
          iconColor: colors.white.color,
          message: Strings.LAST_SUBMISSION_DATE.replace(
            'X',
            claim?.claimMonth
          ).replace('Y', getFormattedDate(claim?.claimLockTime ?? '', 'short')),
        };
    }
  };

  const claimData = getClaimData('CNI');
  const bottomCardData = getBottomCardData('CNI');

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.claimsNo}>
          {Strings.CLAIM_NUMBER_X.replace('X', claim?.claimCode)}
        </Text>
        {getStatusTag('CNI')}
      </View>
      <Divider style={styles.divider} />
      {getTopCard('CNI')}
      <View style={styles.row}>
        <HeaderSubheader
          header={claimData[0].header}
          subHeader={claimData[0].subHeader}
          loading={isLoading}
        />
        <HeaderSubheader
          header={claimData[2].header}
          subHeader={claimData[2].subHeader}
          loading={isLoading}
        />
      </View>
      <View style={styles.row}>
        <HeaderSubheader
          header={claimData[1].header}
          subHeader={claimData[1].subHeader}
          loading={isLoading}
        />
        <HeaderSubheader
          header={claimData[3].header}
          subHeader={claimData[3].subHeader}
          loading={isLoading}
        />
      </View>
      <View style={styles.card}>
        <Icon
          name={bottomCardData.iconName}
          type={bottomCardData.iconType}
          color={bottomCardData.iconColor}
          size={22}
        />
        <ShimmerText
          ref={contentRef}
          width={wvp(144)}
          text={bottomCardData.message}
          textStyle={styles.submissionDateDisclaimer}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    backgroundColor: colors.darkGunmetal.primary,
    paddingVertical: 12,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wvp(10),
    paddingBottom: hvp(20),
  },
  card: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hvp(16),
    paddingHorizontal: wvp(10),
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 4,
    marginHorizontal: wvp(10),
  },
  claimsNo: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.metallicSilver.primaryShade,
    paddingHorizontal: wvp(10),
  },
  divider: {
    backgroundColor: colors.manatee.color,
    height: 1,
    marginBottom: hvp(10),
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
});
