import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
import { Event, PaymentAddInfo } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getPaymentMode, toTitleCase } from '../../Home/helpers';
import {
  Theme,
  ThemeContext,
  currencyFormat,
  titleTruncate,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

interface PaymentTimelineItemProps {
  item: Event;
}

export const PaymentTimelineItem: React.FC<PaymentTimelineItemProps> = ({
  item,
}) => {
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return getPaymentFeed(theme, item, item.addInfo as PaymentAddInfo, navigate);
};

const getPaymentFeed = (
  theme: Theme,
  item: Event,
  addInfo: PaymentAddInfo,
  navigate: any
) => {
  return addInfo?.clientInfo?.buyer?.name ? (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.feed.itemBackground }]}
      onPress={() => {
        navigate(
          `/admin/payments/details?id=${addInfo.id}&inviteId=${addInfo?.clientInfo?.inviteId}`
        );
      }}
    >
      <View
        style={[
          styles.checkContainer,
          { backgroundColor: theme.feed.iconBackground },
          item?.isRead && [
            styles.selectedHighlight,
            { borderRightColor: theme.feed.highlight },
          ],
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
          <Text style={[styles.datetimeText, { color: theme.feed.heading }]}>
            {`${moment(item?.date).format('DD MMM YYYY | hh:mm a')}`}{' '}
            {addInfo?.memberInfo?.name && `| ${addInfo?.memberInfo?.name}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text style={[styles.nameText, { color: theme.text.primary }]}>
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
              <Text
                style={[styles.paymentModeText, { color: theme.feed.heading }]}
              >
                {getPaymentMode(addInfo?.paymentMode?.toLocaleUpperCase()) ??
                  ''}
              </Text>
              <Text style={[styles.amountText, { color: theme.text.primary }]}>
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
