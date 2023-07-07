import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useContext } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Card, BannerVariants, CardVariants, FooterVariants } from './Card';
import { getClaimType } from '../helpers';
import { ClaimsVariants } from '../types/enum';
import { useLazyGetLatestClaimQuery } from '@zonofi/seller-rtk-store';
import { ThemeContext, currencyFormat, titleTruncate } from '@zonofi/shared';

interface ClaimsProps {
  selectedPrincipal: any;
  claimIds?: string;
  workspaceId?: string;
}

export const Claims: React.FC<ClaimsProps> = ({
  selectedPrincipal,
  workspaceId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const linkTo = useLinkTo();
  const navigation = useNavigation();
  useEffect(() => {
    if (
      selectedPrincipal?.principalWorkspaceId &&
      selectedPrincipal?.workspaceId === workspaceId
    ) {
      getClaimData();
    }
  }, [selectedPrincipal?.principalWorkspaceId, workspaceId]);
  const [fetch, response] = useLazyGetLatestClaimQuery();

  async function getClaimData() {
    try {
      await fetch({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        requestedTotalItems: 1,
      });
    } catch (error) {
      console.log(error);
    }
  }

  //TODOMIGRASTORE
  //Add get latest claim slice update in new rtk store slice
  const claimsState = response?.data ? { claim: response?.data[0] } : undefined;
  console.log(claimsState, 'claimsState');
  console.log(claimsState?.claim?.status, 'claimsState?.claim?.status');
  const ClaimType = getClaimType(
    claimsState?.claim?.status ?? '',
    claimsState?.claim?.irn
  );

  console.log(ClaimType, 'ClaimType');
  const getTag = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.INITIATED:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#00A66D' }]}>
            <Text style={styles.tagText}>INITIATED</Text>
          </View>
        );
      case ClaimsVariants.DRAFT:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#00A66D' }]}>
            <Text style={styles.tagText}>DRAFT</Text>
          </View>
        );
      case ClaimsVariants.SUBMITTED:
        return (
          <View style={[styles.tagContainer, { backgroundColor: '#E8A549' }]}>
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
          variant: BannerVariants.SUCCESS,
          textLeft: 'ABI APPROVED',
          textRight: claimsState?.claim?.ABIApprovalDate
            ? `APPROVED ON ${moment(claimsState?.claim?.ABIApprovalDate).format(
                'DD MMM YYYY | hh:mm a'
              )}`
            : undefined,
        };
      case ClaimsVariants.EINVOICE_GENERATED:
        return {
          variant: BannerVariants.SUCCESS,
          textLeft: 'ABI APPROVED',
          textRight: `APPROVED ON ${moment(
            claimsState?.claim?.ABIApprovalDate
          ).format('DD MMM YYYY | hh:mm a')}`,
        };
      case ClaimsVariants.ABI_REJECTED:
        return {
          variant: BannerVariants.FAILURE,
          textLeft: 'ABI REJECTED',
          textRight: `REJECTED ON ${moment(
            claimsState?.claim?.remarks[0]?.updatedDate
          ).format('DD MMM YYYY | hh:mm a')}`,
        };
      case ClaimsVariants.FT_APPROVED:
        return {
          variant: BannerVariants.SUCCESS,
          textLeft: 'FINANCE TEAM APPROVED',
          textRight: `APPROVED ON ${moment(
            claimsState?.claim?.validatedDate
          ).format('DD MMM YYYY | hh:mm a')}`,
        };
      case ClaimsVariants.FT_REJECTED:
        return {
          variant: BannerVariants.FAILURE,
          textLeft: 'FINANCE TEAM REJECTED',
          textRight: `REJECTED ON ${moment(
            claimsState?.claim?.remarks[0]?.updatedDate
          ).format('DD MMM YYYY | hh:mm a')}`,
        };
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return {
          variant: BannerVariants.OTHER,
          textLeft: 'CREDIT NOTE GENERATED',
          textRight: `GENERATED ON ${moment(
            claimsState?.claim?.creditNoteDate
          ).format('DD MMM YYYY | hh:mm a')}`,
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
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'CREATED DATE',
            value: moment(claimsState?.claim?.createdDate).format(
              'DD MMMM, YYYY'
            ),
          },
          {
            heading: 'TOTAL ACTIVITIES',
            value: `${
              claimsState?.claim?.activitiesCount?.totalActivities ?? '-'
            }`,
          },
          {
            heading: 'TEAM ACTIVITIES',
            value: `${
              claimsState?.claim?.activitiesCount?.claimedActivities ?? '-'
            }`,
          },
        ];
      case ClaimsVariants.DRAFT:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            value: currencyFormat.format(
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            ),
            taxIncluded: true,
          },
          {
            heading: 'TOTAL ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.totalActivities}`,
          },
          {
            heading: 'CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
        ];
      case ClaimsVariants.SUBMITTED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            value: currencyFormat.format(
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            ),
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.ABI_APPROVED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'APPROVED AMOUNT',
            value: currencyFormat.format(
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            ),
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.EINVOICE_GENERATED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'APPROVED AMOUNT',
            value: currencyFormat.format(
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            ),
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.ABI_REJECTED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'APPROVED AMOUNT',
            value: ` ${
              !_.isNull(claimsState?.claim?.approvedAmount)
                ? currencyFormat.format(
                    claimsState?.claim?.claimedAmount +
                      claimsState?.claim?.taxAmount
                  )
                : '-'
            }`,
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.FT_APPROVED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'APPROVED AMOUNT',
            value: currencyFormat.format(
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            ),
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.FT_REJECTED:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'APPROVED AMOUNT',
            value: `${
              !_.isNull(claimsState?.claim?.approvedAmount)
                ? currencyFormat.format(claimsState?.claim?.approvedAmount)
                : '-'
            }`,
            taxIncluded: true,
          },
          {
            heading: 'TOTAL CLAIMED ACTIVITIES',
            value: `${claimsState?.claim?.activitiesCount.claimedActivities}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
          },
        ];
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return [
          {
            heading: 'CLAIM FOR',
            value: `${claimsState?.claim?.claimMonth}, ${claimsState?.claim?.claimYear}`,
          },
          {
            heading: 'TOTAL CLAIMED AMOUNT',
            value: `${
              claimsState?.claim?.claimedAmount + claimsState?.claim?.taxAmount
            }`,
            taxIncluded: true,
          },
          {
            heading: 'CREDIT NOTE NO',
            value: `${claimsState?.claim?.creditNoteNumber}`,
          },
          {
            heading: 'GST INVOICE NO',
            value: `${claimsState?.claim?.invoiceRefNumber}`,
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
        return FooterVariants.FAILURE;
      default:
        return FooterVariants.NORMAL;
    }
  };

  const getFooter = (type: ClaimsVariants) => {
    switch (type) {
      case ClaimsVariants.INITIATED:
        return [
          {
            icon: (
              <Icon
                name="infocirlceo"
                type={'antdesign'}
                size={21.3}
                color={theme.text.primary}
              />
            ),
            value: `For the Month of ${
              claimsState?.claim?.claimMonth
            } - Last Date of Submission is ${moment(
              claimsState?.claim?.claimLockTime
            ).format('Do MMM')}`,
          },
        ];
      case ClaimsVariants.DRAFT:
        return [
          {
            icon: (
              <Icon
                name="infocirlceo"
                type={'antdesign'}
                size={21.3}
                color={theme.text.primary}
              />
            ),
            value: `For the Month of ${
              claimsState?.claim?.claimMonth
            } - Last Date of Submission is ${moment(
              claimsState?.claim?.claimLockTime
            ).format('Do MMM')}`,
          },
        ];
      case ClaimsVariants.SUBMITTED:
        return [
          {
            icon: (
              <Icon
                type={'feather'}
                name="check-circle"
                size={21.3}
                color={'#E8A549'}
              />
            ),
            value: `Claim for the month of ${claimsState?.claim?.claimMonth} ${
              claimsState?.claim?.claimYear
            } is submitted on ${moment(
              claimsState?.claim?.remarks[0]?.updatedDate
            ).format('Do MMM, YYYY')}.`,
          },
        ];
      case ClaimsVariants.ABI_APPROVED:
        return [
          {
            icon: (
              <Icon
                type={'feather'}
                name="check-circle"
                size={21.3}
                color={'#00A66D'}
              />
            ),
            value: (
              <Text
                style={[
                  styles.footerContent,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Claim is approved by ABI - eInvoice not generated
                <LinearGradient
                  colors={['#49CCA0', '#00AA70']}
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
                type={'feather'}
                name="check-circle"
                size={21.3}
                color={'#00A66D'}
              />
            ),
            value: `Claim is approved by ABI - eInvoice generated with IRN ${
              !_.isNull(claimsState?.claim?.irn)
                ? titleTruncate(claimsState?.claim?.irn, 45)
                : '-'
            }`,
          },
        ];
      case ClaimsVariants.ABI_REJECTED:
        return [
          {
            icon: (
              <Icon
                name="closecircleo"
                type={'antdesign'}
                size={21.3}
                color={'#E85B49'}
              />
            ),
            value: `Claim is rejected by ABI - Resubmit by ${moment(
              claimsState?.claim?.remarks[0]?.updatedDate
            ).format('Do MMM, YYYY')} \nReason: ${
              claimsState?.claim?.remarks[0]?.remark
            }.`,
          },
        ];
      case ClaimsVariants.FT_APPROVED:
        return [
          {
            icon: (
              <Icon
                type={'feather'}
                name="check-circle"
                size={21.3}
                color={'#00A66D'}
              />
            ),
            value: `Claim for the month of ${claimsState?.claim?.claimMonth} ${
              claimsState?.claim?.claimYear
            } is approved by Finance team on ${moment(
              claimsState?.claim?.validatedDate
            ).format('Do MMM, YYYY')}.`,
          },
        ];
      case ClaimsVariants.FT_REJECTED:
        return [
          {
            icon: (
              <Icon
                name="closecircleo"
                type={'antdesign'}
                size={21.3}
                color={'#E85B49'}
              />
            ),
            value: `Claim is rejected by Finance team on ${moment(
              claimsState?.claim?.remarks[0]?.updatedDate
            ).format('Do MMM, YYYY')}  \nReason: ${
              claimsState?.claim?.remarks[0]?.remark
            }.`,
          },
        ];
      case ClaimsVariants.CREDIT_NOTE_GEN:
        return [
          {
            icon: (
              <Icon
                type={'feather'}
                name="check-circle"
                size={21.3}
                color={'#4CA6D0'}
              />
            ),
            value: `Credit Note of ${currencyFormat.format(
              claimsState?.claim?.creditNoteAmount
            )}
            for the claim generated on ${moment(
              claimsState?.claim?.creditNoteDate
            ).format('DD MMM, YYYY')}.`,
          },
        ];
      default:
        return undefined;
    }
  };

  const getEmptyState = () => {
    if (_.isEmpty(selectedPrincipal?.principalWorkspaceId)) {
      return true;
      // @ts-ignore
    } else if (claimsState?.isLoading) {
      return false;
    } else {
      return _.isUndefined(claimsState?.claim) || _.isNull(claimsState?.claim);
    }
  };

  return (
    <Card
      variant={CardVariants.CLAIMS}
      orderClaimNumber={claimsState?.claim?.claimCode}
      rightTag={getTag(ClaimType)}
      banner={getBannerDetails(ClaimType)}
      data={getData(ClaimType)}
      footer={getFooter(ClaimType)}
      footerVariant={getFooterVariant(ClaimType)}
      isLoading={response?.isLoading}
      isEmpty={getEmptyState()}
      isClaim={true}
      navigateToDetails={() =>
        // @ts-ignore
        navigation.navigate('principal', {
          screen: 'claims',
          params: {
            claimId: `${claimsState?.claim?.id}`,
            inviteId: `${selectedPrincipal?.inviteId}`,
            workspaceId: `${selectedPrincipal?.principalWorkspaceId}`,
            appId: `CLMAPP01`,
            mode: `new`,
          },
        })
      }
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
    fontFamily: 'Fira Sans',
    fontSize: 8,
    fontWeight: '600',
    color: '#fff',
  },
  footerContent: {
    fontSize: 12,
  },
});
