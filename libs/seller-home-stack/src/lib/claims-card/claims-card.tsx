/* eslint-disable-next-line */

import Icon from 'react-native-easy-icon';
import { useLinkTo } from '@react-navigation/native';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import { useAppSelector, getClaimsState } from '@zonofi/seller-store';
import {
  SellerCardBanner,
  SellerCardVariants,
  SellerCardFooter,
  ClaimStatus,
  ClaimsVariants,
} from '@zonofi/helpers';
import { OrdersClaimsCard } from '@zonofi/seller-home-stack';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';

interface ClaimsProps {
  // principalWorkspaceID: string;
  // claimsData: any;
  // inviteId: string;
  // claimIds?: string;
}

export const Claims: React.FC<ClaimsProps> = (
  {
    // principalWorkspaceID,
    // inviteId,
    // claimsData,
  }
) => {
  // const linkTo = useLinkTo();

  // useEffect(() => {
  //   if (principalWorkspaceID) {
  //     getClaimData();
  //   }
  // }, [principalWorkspaceID]);

  // async function getClaimData() {
  //   await claimsData({
  //     sellerWorkspaceId: principalWorkspaceID,
  //     inviteId: inviteId,
  //     requestedTotalItems: 1,
  //   });
  // }

  // const claimsState = useAppSelector(getClaimsState);
  const getClaimType = (type: string) => {
    switch (type) {
      case ClaimStatus.INITIATED:
        return ClaimsVariants.INITIATED;
      case ClaimStatus.DRAFT:
        return ClaimsVariants.DRAFT;
      case ClaimStatus.SUBMITTED:
        return ClaimsVariants.SUBMITTED;
      case ClaimStatus.ABI_APPROVED:
      // return !_.isNull(claimsState.claim?.irn)
      //   ? ClaimsVariants.EINVOICE_GENERATED
      //   : ClaimsVariants.ABI_APPROVED;
      case ClaimStatus.ABI_REJECTED:
        return ClaimsVariants.ABI_REJECTED;
      case ClaimStatus.FT_APPROVED:
        return ClaimsVariants.FT_APPROVED;
      case ClaimStatus.FT_REJECTED:
        return ClaimsVariants.FT_REJECTED;
      case ClaimStatus.CREDIT_NOTE_GEN:
        return ClaimsVariants.CREDIT_NOTE_GEN;
      default:
        return;
    }
  };
  // const ClaimType = getClaimType(claimsState.claim?.status ?? '');
  const ClaimType = ClaimsVariants.INITIATED;

  const getTag = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.INITIATED:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.MunsellGreen.opacity },
            ]}
          >
            <Text
              style={[styles.tagText, { color: colors.MunsellGreen.color }]}
            >
              INITIATED
            </Text>
          </View>
        );
      case ClaimsVariants.DRAFT:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.Jade.color },
            ]}
          >
            <Text style={styles.tagText}>DRAFT</Text>
          </View>
        );
      case ClaimsVariants.SUBMITTED:
        return (
          <View
            style={[
              styles.tagContainer,
              { backgroundColor: colors.indianYellow.color },
            ]}
          >
            <Text style={styles.tagText}>SUBMITTED</Text>
          </View>
        );
      default:
        return undefined;
    }
  };

  const getBannerDetails = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.ABI_APPROVED:
        return {
          variant: SellerCardBanner.SUCCESS,
          textLeft: 'ABI APPROVED',
          textRight: `APPROVED ON`,
          // textRight: claimsState.claim?.ABIApprovalDate
          //   ? `APPROVED ON ${claimsState.claim?.ABIApprovalDate}`
          //   : undefined,
        };
      case ClaimsVariants.EINVOICE_GENERATED:
        return {
          variant: SellerCardBanner.SUCCESS,
          textLeft: 'ABI APPROVED',
          textRight: `APPROVED ON`,
          // textRight: `APPROVED ON ${claimsState.claim?.ABIApprovalDate}`,
        };
      case ClaimsVariants.ABI_REJECTED:
        return {
          variant: SellerCardBanner.FAILURE,
          textLeft: 'ABI REJECTED',
          textRight: `APPROVED ON`,
          // textRight: `REJECTED ON ${moment(
          //   claimsState.claim?.remarks[0]?.updatedDate
          // ).format('Do MMMM, YYYY')}`,
        };
      case ClaimsVariants.FT_APPROVED:
        return {
          variant: SellerCardBanner.SUCCESS,
          textLeft: 'FINANCE TEAM APPROVED',
          textRight: `APPROVED ON`,
          // textRight: `APPROVED ON ${moment(
          //   claimsState.claim?.validatedDate
          // ).format('Do MMMM, YYYY')}`,
        };
      case ClaimsVariants.FT_REJECTED:
        return {
          variant: SellerCardBanner.FAILURE,
          textLeft: 'FINANCE TEAM REJECTED',
          textRight: `APPROVED ON`,
          // textRight: `REJECTED ON ${moment(
          //   claimsState.claim?.remarks[0]?.updatedDate
          // ).format('Do MMMM, YYYY')}`,
        };
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return {
          variant: SellerCardBanner.OTHER,
          textLeft: 'CREDIT NOTE GENERATED',
          textRight: `APPROVED ON`,
          // textRight: `GENERATED ON ${moment(
          //   claimsState.claim?.creditNoteDate
          // ).format('Do MMMM, YYYY')}`,
        };
      default:
        return undefined;
    }
  };

  const getData = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.INITIATED:
        return [
          {
            heading: 'CLAIM FOR',
            value: '',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
          },
          {
            heading: 'CREATED DATE',
            // value: moment(claimsState.claim?.createdDate).format(
            //   'DD MMMM YYYY'
            // ),
            value: '',
          },
          {
            heading: 'TOTAL ACTIVITIES',
            // value: `${
            //   claimsState.claim?.activitiesCount?.totalActivities ?? '-'
            // }`,
            value: '',
          },
          {
            heading: 'TEAM ACTIVITIES',
            // value: `${
            //   claimsState.claim?.activitiesCount?.claimedActivities ?? '-'
            // }`,
            value: '',
          },
        ];
      case ClaimsVariants.DRAFT:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            // value: `₹ ${
            //   claimsState.claim?.claimedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.totalActivities}`,
            value: '',
          },
          {
            heading: 'CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
        ];
      case ClaimsVariants.SUBMITTED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            // value: `₹ ${
            //   claimsState.claim?.claimedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.ABI_APPROVED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'APPROVED AMOUNT',
            // value: `₹ ${
            //   claimsState.claim?.approvedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.EINVOICE_GENERATED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'APPROVED AMOUNT',
            // value: `₹ ${
            //   claimsState.claim?.approvedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.ABI_REJECTED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'APPROVED AMOUNT',
            // value: ` ${
            //   !_.isNull(claimsState.claim?.approvedAmount)
            //     ? `₹ ${
            //         claimsState.claim?.approvedAmount +
            //         claimsState.claim?.taxAmount
            //       }`
            //     : '-'
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.FT_APPROVED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'APPROVED AMOUNT',
            // value: `₹ ${
            //   claimsState.claim?.approvedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.FT_REJECTED:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'APPROVED AMOUNT',
            // value: `${
            //   !_.isNull(claimsState.claim?.approvedAmount)
            //     ? `₹ ${claimsState.claim?.approvedAmount}`
            //     : '-'
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            // value: `${claimsState.claim?.activitiesCount.claimedActivities}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return [
          {
            heading: 'CLAIM FOR',
            // value: `${claimsState.claim?.claimMonth}, ${claimsState.claim?.claimYear}`,
            value: '',
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            // value: `${
            //   claimsState.claim?.claimedAmount + claimsState.claim?.taxAmount
            // }`,
            value: '',
            taxIncluded: true,
          },
          {
            heading: 'CREDIT NOTE NO',
            // value: `${claimsState.claim?.creditNoteNumber}`,
            value: '',
          },
          {
            heading: 'GST INVOICE NO',
            // value: `${claimsState.claim?.invoiceRefNumber}`,
            value: '',
          },
        ];
      default:
        return [];
    }
  };

  const getFooterVariant = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.ABI_REJECTED:
      case ClaimsVariants.FT_REJECTED:
        return SellerCardFooter.FAILURE;
      default:
        return SellerCardFooter.NORMAL;
    }
  };

  const getFooter = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.INITIATED:
        return [
          {
            icon: (
              <Icon
                type="antdesign"
                name="infocirlceo"
                size={21.3}
                color={colors.white.color}
              />
            ),
            // value: `For the Month of ${
            //   claimsState.claim?.claimMonth
            // } - Last Date of Submission is ${moment(
            //   claimsState.claim?.claimLockTime
            // ).format('Do MMMM')}`,
            value: `For the Month of - Last Date of Submission is`,
          },
        ];
      case ClaimsVariants.DRAFT:
        return [
          {
            icon: (
              <Icon
                type="antdesign"
                name="infocirlceo"
                size={21.3}
                color={colors.white.color}
              />
            ),
            // value: `For the Month of ${
            //   claimsState.claim?.claimMonth
            // } - Last Date of Submission is ${moment(
            //   claimsState.claim?.claimLockTime
            // ).format('Do MMMM')}`,
            value: `For the Month of - Last Date of Submission is`,
          },
        ];
      case ClaimsVariants.SUBMITTED:
        return [
          {
            icon: (
              <Icon
                type="feather"
                name="check-circle"
                size={21.3}
                color={colors.indianYellow.color}
              />
            ),
            // value: `Claim for the month of ${claimsState.claim?.claimMonth} ${
            //   claimsState.claim?.claimYear
            // } is submitted on ${moment(
            //   claimsState.claim?.remarks[0]?.updatedDate
            // ).format('Do MMMM, YYYY')}.`,
            value: `For the Month of - Last Date of Submission is`,
          },
        ];
      case ClaimsVariants.ABI_APPROVED:
        return [
          {
            icon: (
              <Icon
                type="feather"
                name="check-circle"
                size={21.3}
                color={colors.Jade.color}
              />
            ),
            value: (
              <Text style={styles.footerContent}>
                Claim is approved by ABI - einvoice not generated
                <LinearGradient
                  colors={[colors.eucalyptus.color, colors.Jade.color2]}
                  style={[styles.tagContainer, { margin: 0 }]}
                >
                  <Text style={styles.tagText}>{`Generate eInvoice >`}</Text>
                </LinearGradient>
              </Text>
            ),
          },
        ];
      case ClaimsVariants.EINVOICE_GENERATED:
        return [
          {
            icon: (
              <Icon
                type="feather"
                name="check-circle"
                size={21.3}
                color={colors.Jade.color}
              />
            ),
            value: `Claim is approved by ABI - einvoice generated with IRN `,
            // ${
            //   !_.isNull(claimsState.claim?.irn) ? claimsState.claim?.irn : '-'
            // }`,
          },
        ];
      case ClaimsVariants.ABI_REJECTED:
        return [
          {
            icon: (
              <Icon
                type="antdesign"
                name="closecircleo"
                size={21.3}
                color={colors.venetianRed.color}
              />
            ),
            value: `Claim is rejected by ABI - Resubmit by.`,
            // ${moment(
            //   claimsState.claim?.remarks[0]?.updatedDate
            // ).format('Do MMMM, YYYY')} \nReason: ${
            //   claimsState.claim?.remarks[0]?.remark
            // }.`,
          },
        ];
      case ClaimsVariants.FT_APPROVED:
        return [
          {
            icon: (
              <Icon
                type="feather"
                name="check-circle"
                size={21.3}
                color={colors.Jade.color}
              />
            ),
            // value: `Claim for the month of ${claimsState.claim?.claimMonth} ${
            //   claimsState.claim?.claimYear
            // } is approved by Finance team on ${moment(
            //   claimsState.claim?.validatedDate
            //   ).format('Do MMMM, YYYY')}.`,
            value: `Claim for the month of is approved by Finance team on.`,
          },
        ];
      case ClaimsVariants.FT_REJECTED:
        return [
          {
            icon: (
              <Icon
                type="antdesign"
                name="closecircleo"
                size={21.3}
                color={colors.venetianRed.color}
              />
            ),
            value: `Claim is rejected by Finance team on.`,
            // ${moment(
            //   claimsState.claim?.remarks[0]?.updatedDate
            // ).format('Do MMMM, YYYY')}  \nReason: ${
            //   claimsState.claim?.remarks[0]?.remark
            // }.`,
          },
        ];
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return [
          {
            icon: (
              <Icon
                type="feather"
                name="check-circle"
                size={21.3}
                color={colors.maximumBlue.color}
              />
            ),
            // value: `Credit Note of ₹ ${
            //   claimsState.claim?.creditNoteAmount
            // } for the claim generated on ${moment(
            //   claimsState.claim?.creditNoteDate
            // ).format('DD MMMM, YYYY')}.`,
            value: ` Credit Note of ₹ for the claim generated on `,
          },
        ];
      default:
        return undefined;
    }
  };
  // const getEmptyState = () => {
  //   if (_.isEmpty(principalWorkspaceID)) {
  //     return true;
  //   } else if (claimsState?.isLoading) {
  //     return false;
  //   } else {
  //     return _.isUndefined(claimsState.claim) || _.isNull(claimsState.claim);
  //   }
  // };

  return (
    <OrdersClaimsCard
      variant={SellerCardVariants.CLAIMS}
      // orderClaimNumber={claimsState.claim?.claimCode}
      orderClaimNumber={'Claims No • C202080-248U23'}
      rightTag={getTag(ClaimType)}
      banner={getBannerDetails(ClaimType)}
      data={getData(ClaimType)}
      footer={getFooter(ClaimType)}
      footerVariant={getFooterVariant(ClaimType)}
      // isLoading={claimsState?.isLoading}
      // isEmpty={getEmptyState()}
      // navigateToDetails={() =>
      //   linkTo(
      //     `/admin/channels/claimApp?claimId=${claimsState?.claim?.id}&inviteId=${inviteId}&workspaceId=${principalWorkspaceID}&appId=CLMAPP01&mode=new`
      //   )
      // }
    />
  );
};

const styles = StyleSheet.create({
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '2%',
    marginHorizontal: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 8,
    fontWeight: '600',
    letterSpacing: 1,
  },
  footerContent: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
  },
});
