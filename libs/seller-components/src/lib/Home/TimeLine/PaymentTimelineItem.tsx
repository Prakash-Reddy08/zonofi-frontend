import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import checkCircle from '../../../Assets/Circle.svg';
import checkCircleSeleted from '../../../Assets/CircleColor.svg';
import {
  CustomerAddInfo,
  EntityType,
  EventModel,
  InvoiceAddInfo,
  OrderAddInfo,
  PaymentAddInfo,
} from '@zonofi/seller-store';
import moment from 'moment';

interface PaymentTimelineItemProps {
  item: EventModel;
}

export const PaymentTimelineItem: React.FC<PaymentTimelineItemProps> = ({
  item,
}) => {
  switch (item.entity) {
    case EntityType.Payment:
      return getPaymentFeed(item, item.addInfo as PaymentAddInfo);
    case EntityType.Order:
      return getOrderFeed(item, item.addInfo as OrderAddInfo);
    case EntityType.Customer:
      return getCustomerFeed(item, item.addInfo as CustomerAddInfo);
    case EntityType.Invoice:
      return getInvoiceFeed(item, item.addInfo as InvoiceAddInfo);
    default:
      return null;
  }
};
const getPaymentFeed = (item: EventModel, addInfo: PaymentAddInfo) => {
  return addInfo?.clientInfo?.buyer?.name ? (
    <TouchableOpacity style={styles.container}>
      <View
        style={[
          styles.checkContainer,
          item?.isRead && styles.selectedHighlight,
        ]}
      >
        {item?.isRead ? (
          <img src={checkCircleSeleted} />
        ) : (
          <img src={checkCircle} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.datetimeText}>
            {`${moment(item?.date).format('DD MMM YYYY | HH:MM A')}`}{' '}
            {addInfo?.memberInfo?.name && `| ${addInfo?.memberInfo?.name}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text style={styles.nameText}>
                {addInfo?.clientInfo?.buyer?.name}
              </Text>
            </View>
            {true && getTag('PAYMENT')}
          </View>
        </View>
        <View>
          {addInfo?.amountPaid && (
            <>
              <Text style={styles.paymentModeText}>
                {addInfo?.paymentMode ?? ''}
              </Text>
              <Text style={styles.amountText}>
                <Text style={styles.rupeeSymStyle}>₹</Text>
                {addInfo?.amountPaid}
              </Text>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ) : null;
};
const getOrderFeed = (item: EventModel, addInfo: OrderAddInfo) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View
        style={[
          styles.checkContainer,
          item?.isRead && styles.selectedHighlight,
        ]}
      >
        {item?.isRead ? (
          <img src={checkCircleSeleted} />
        ) : (
          <img src={checkCircle} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.datetimeText}>
            {`${moment(item?.date).format('DD MMM YYYY | HH:MM A')}`}{' '}
            {item?.userName && `| ${item?.userName}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text style={styles.nameText}>{`Order # ${
                addInfo?.erpOrderNumber ?? ''
              } - ${addInfo?.status}`}</Text>
            </View>
            {getTag(item?.entity)}
          </View>
          {/* <View>
            <Text style={styles.paymentModeText}>
              {addInfo?.erpOrderNumber ?? ''}
            </Text>
          </View> */}
          {/* <Text style={styles.amountText}>
            <Text style={styles.rupeeSymStyle}>₹</Text>
            {addInfo?.totalWithTax}
          </Text> */}
        </View>
      </View>
    </TouchableOpacity>
  );
};
const getInvoiceFeed = (item: EventModel, addInfo: InvoiceAddInfo) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View
        style={[
          styles.checkContainer,
          item?.isRead && styles.selectedHighlight,
        ]}
      >
        {item?.isRead ? (
          <img src={checkCircleSeleted} />
        ) : (
          <img src={checkCircle} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.datetimeText}>
            {`${moment(item?.date).format('DD MMM YYYY | HH:MM A')}`}{' '}
            {item?.userName && `| ${item?.userName}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text
                style={styles.nameText}
              >{`New ${addInfo?.total} Invoice Records Uploaded`}</Text>
            </View>
            {getTag(item?.entity?.toLocaleUpperCase())}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const getCustomerFeed = (item: EventModel, addInfo: CustomerAddInfo) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View
        style={[
          styles.checkContainer,
          item?.isRead && styles.selectedHighlight,
        ]}
      >
        {item?.isRead ? (
          <img src={checkCircleSeleted} />
        ) : (
          <img src={checkCircle} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.datetimeText}>
            {`${moment(item?.date).format('DD MMM YYYY | HH:MM A')}`}{' '}
            {item?.userName && `| ${item?.userName}`}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View>
              <Text
                style={styles.nameText}
              >{`New ${addInfo?.total} Customer Records Uploaded`}</Text>
            </View>
            {getTag(item?.entity?.toLocaleUpperCase())}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const TAG_COLORS = [
  {
    payment: '#00A66D',
    invoice: '#E85B49',
    order: '#E8A549',
    claim: '#1E4253',
    customer: '#4CA6D0',
  },
];

const getTag = (text: string) => {
  let color = '#00A66D';
  switch (text?.toLocaleLowerCase()) {
    case EntityType.Payment:
      color = '#00A66D';
      break;
    case EntityType.Order:
      color = '#E8A549';
      break;
    case EntityType.Invoice:
      color = '#E85B49';
      break;
    case EntityType.Customer:
      color = '#1E4253';
      break;
    case EntityType.Claim:
      color = TAG_COLORS.find((x) => x.claim)?.claim;
      break;
  }
  return (
    <View style={styles.tagContainer}>
      <Text
        style={[styles.tagText, { backgroundColor: color }]}
      >{` ${text} `}</Text>
    </View>
  );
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
