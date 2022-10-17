import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
import { EventModel, PaymentAddInfo } from '@zonofi/seller-store';
import moment from 'moment';
import { useLinkTo } from '@react-navigation/native';
import { currencyFormat, titleTruncate } from '@zonofi/seller-helpers';
import { getPaymentMode, toTitleCase } from '../../Home/helpers';

interface PaymentTimelineItemProps {
  item: EventModel;
}

export const PaymentTimelineItem: React.FC<PaymentTimelineItemProps> = ({
  item,
}) => {
  const linkTo = useLinkTo();
  return getPaymentFeed(item, item.addInfo as PaymentAddInfo, linkTo);
};

const getPaymentFeed = (
  item: EventModel,
  addInfo: PaymentAddInfo,
  linkTo: any
) => {
  return addInfo?.clientInfo?.buyer?.name ? (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        linkTo(
          `/admin/payments/details?id=${addInfo.id}&inviteId=${addInfo?.clientInfo?.inviteId}`
        );
      }}
    >
      <View
        style={[
          styles.checkContainer,
          item?.isRead && styles.selectedHighlight,
        ]}
      >
        {item?.isRead ? (
          <img src={SVGS.CircleColor} />
        ) : (
          <img src={SVGS.CircleIconSVG} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.datetimeText}>
            {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
            {addInfo?.memberInfo?.name && `| ${addInfo?.memberInfo?.name}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text style={styles.nameText}>
                {titleTruncate(
                  toTitleCase(addInfo?.clientInfo?.buyer?.name),
                  25
                )}
              </Text>
            </View>
          </View>
        </View>
        <View>
          {addInfo?.amountPaid && (
            <>
              <Text style={styles.paymentModeText}>
                {getPaymentMode(addInfo?.paymentMode?.toLocaleUpperCase()) ??
                  ''}
              </Text>
              <Text style={styles.amountText}>
                {currencyFormat.format(addInfo?.amountPaid)}
              </Text>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: '1%',
    marginVertical: '1.2%',
    flexDirection: 'row',
    backgroundColor: Colors.gunMetal,
    borderRadius: 6,
  },
  checkContainer: {
    width: '12%',
    backgroundColor: Colors.arsenic,
    justifyContent: 'center',
    alignItems: 'center',
    padding: '3%',
    borderBottomLeftRadius: 6,
    borderTopLeftRadius: 6,
  },
  infoContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '2%',
    paddingBottom: '2%',
    paddingTop: '2.5%',
    flexDirection: 'row',
    width: '88%',
  },
  datetimeText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    color: Colors.zonoDarkGrey,
    lineHeight: 14,
  },
  nameText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    color: Colors.zonoWhite,
    fontWeight: 'bold',
    lineHeight: 19,
  },
  paymentModeText: {
    fontSize: 10,
    fontFamily: 'Fira Sans',
    color: Colors.zonoDarkGrey,
    textAlign: 'right',
    lineHeight: 12,
  },
  rupeeSymStyle: {
    fontSize: 15,
    lineHeight: 17,
    textAlignVertical: 'top',
  },
  amountText: {
    fontSize: 22,
    fontFamily: 'Fira Sans',
    color: Colors.zonoWhite,
    textAlign: 'right',
    lineHeight: 21,
  },
  selectedHighlight: {
    borderRightColor: Colors.maximumBlue,
    borderRightWidth: 2,
  },
  tagContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '5%',
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 8,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 12,
    borderRadius: 1,
  },
});
