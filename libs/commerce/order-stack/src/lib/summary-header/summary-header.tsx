import { SVGS } from '@zonofi/commerce-design-system';
import { getActiveOrder, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';

interface SummaryHeaderProps {
  setIsModalOpen?: (item: boolean) => void;
  isModalOpen?: boolean;
  navigate: () => void;
  summaryData: {
    label: string;
    value: number | string;
    color?: string;
  }[];
}

export const SummaryHeader: React.FC<SummaryHeaderProps> = ({
  navigate,
  summaryData,
  setIsModalOpen,
  isModalOpen,
}) => {
  const [showState, setShowState] = useState(false);
  const [status, setStatus] = useState('Draft');
  const orderDetails = useAppSelector(getActiveOrder);

  const SummaryCard = (label: string, value: number, color?: string) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text
          style={[
            styles.amountStyles,
            {
              color: color ?? colors.white.color,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };

  const getStatus = (val: string) => {
    switch (val) {
      case 'WaitingForCNF':
        return 'Submitted';
      case 'Active':
        return 'Active';
      case 'PaymentAuthorized':
        return 'Draft';
      case 'Confirmed':
        return 'Confirmed';
      case 'Billed':
        return 'Billed';
      default:
        return val;
    }
  };

  const getTag = () => {
    return (
      <View
        style={[
          styles.tagContainer,
          {
            backgroundColor:
              status === 'Active'
                ? colors.crayolaGreen.secondary
                : status === 'Cancelled'
                ? colors.blackCoffee.color
                : status === 'Draft'
                ? colors.jade.color
                : colors.gunMetal.primary,
          },
        ]}
      >
        <Text
          style={[
            styles.tagText,
            {
              color:
                status === 'Active'
                  ? colors.munsellGreen.color
                  : status === 'Cancelled'
                  ? colors.venetianRed.color
                  : status === 'Draft'
                  ? colors.white.color
                  : colors.manatee.color,
            },
          ]}
        >
          {status}
        </Text>
      </View>
    );
  };
  useEffect(() => {
    if (orderDetails?.status) {
      setStatus(getStatus(orderDetails?.status));
    }
  }, [orderDetails]);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.subViewContainer}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
          onPress={navigate}
        />

        <View style={[styles.statusSubView]}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.orderidText}>{orderDetails?.id}</Text>
            <View style={styles.statusContainer}>
              <View style={styles.rowCenter}>
                <View style={{ paddingHorizontal: 6, marginVertical: 3 }}>
                  {getTag()}
                </View>
              </View>
            </View>
          </View>

          <Text style={[styles.cfaText]}>
            {moment(orderDetails?.createdAt).format('D MMM, YYYY')}
          </Text>
        </View>
      </View>
      <FulfillmentSelectInput
        showDropdown={showState}
        setShowDropdown={setShowState}
      />
      <View style={styles.summaryContainer}>
        <View style={styles.summarView}>
          {summaryData?.map((el: any, index) => {
            return (
              <>
                {SummaryCard(el.label, el.value, el.color)}
                {index < summaryData?.length - 1 && (
                  <View style={styles.summaryCardLine} />
                )}
              </>
            );
          })}
        </View>
      </View>

      <Pressable
        style={{ alignSelf: 'center', marginRight: '1%' }}
        onPress={() => setIsModalOpen(isModalOpen ? false : true)}
      >
        {isModalOpen ? (
          <img src={SVGS.CancelIcon} alt="" height={20} />
        ) : (
          <img src={SVGS.Filter} alt="" height={20} />
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  cfaSelectedView: {
    marginTop: 11,
  },
  statusSubView: {
    display: 'flex',
  },
  statusContainer: {
    display: 'flex',
    width: '92%',
  },
  summaryContainer: {
    width: '65%',
    marginRight: '3%',
    zIndex: -1,
    height: 71,
  },
  orderidText: {
    fontSize: 20,
    color: colors.zonoWhite.color,
    opacity: 1,
  },
  cfaText: {
    fontSize: 13,
    textTransform: 'capitalize',
    marginTop: 3,
    color: colors.metallicSilver.color,
    ...fontConfig.default.regular,
  },
  draftText: {
    color: colors.mediumAquamarine.color,
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    margin: 'auto',
  },
  draftView: {
    borderRadius: 4,
    flexWrap: 'wrap',
    paddingHorizontal: 6,
    width: 64,
    height: 21,
    marginTop: 2,
    backgroundColor: colors.japaneseIndigo.primary,
    marginHorizontal: 6,
  },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    padding: 10,
  },
  subViewContainer: {
    display: 'flex',
    flexDirection: 'row',
  },
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
    marginTop: -2,
  },
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: colors.gunMetal.teritiary,
    borderRadius: 6,
    width: '100%',
    height: '100%',
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: colors.manatee.color,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: colors.manatee.color,
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    color: colors.zonoWhite.color,
    fontFamily: 'Fira Sans',
    fontSize: 20,
  },
  tagContainer: {
    backgroundColor: colors.mediumAquamarine.opacity30,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    color: colors.mediumAquamarine.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    fontFamily: 'Fira Sans',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regularText14Grey: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.independence.color,
  },
});

export default SummaryHeader;
