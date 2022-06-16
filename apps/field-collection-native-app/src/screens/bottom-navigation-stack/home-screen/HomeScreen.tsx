import React, { useRef } from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  CalendarCarousel,
  colors,
  GradientBorderCard,
  IconInfoCard,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { fontConfig, ShimmerPlaceHolder } from '@zonofi/design-system';
import { Divider } from 'react-native-paper';
import {
  CalendarCarouselObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/helpers';
import Icon from 'react-native-easy-icon';
import Carousel from 'react-native-reanimated-carousel';
import moment from 'moment';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = () => {
  const API_MOCK_DATA = {
    seller_name: 'Maxima Electricals',
    outstanding_amount: '38,000',
    invoices: '140',
    customers: '60',
  };

  const ref1 = useRef<ShimmerTextRefObject>(null);
  const ref2 = useRef<ShimmerTextRefObject>(null);
  setTimeout(() => {
    ref1.current.show();
    ref2.current.show();
  }, 500);

  const daysInMonth = moment().daysInMonth();
  const startOfMonth = moment().startOf('month');

  Dimensions.get('window').width;

  const [days, setDays] = React.useState<CalendarCarouselObject[]>([]);

  const getAllDays = () => {
    let days: string[] = [];
    for (let i = 0; i < daysInMonth; i = i + 1) {
      console.log(startOfMonth.format('DD'));
      days.push(startOfMonth.format('DD'));
      startOfMonth.add(1, 'days');
    }
    return days;
  };

  React.useEffect(() => {
    const listOfDays = getAllDays();
    const curretDate = moment().format('DD');
    const list: CalendarCarouselObject[] = listOfDays.map((value) => {
      return {
        date: value.length === 1 ? '0' + value : value,
        day: value === curretDate ? 'Today' : '',
      };
    });
    setDays(list);
  }, []);

  return (
    <LinearGradient
      colors={[
        colors.backgroundLinearGradient.firstcolor,
        colors.backgroundLinearGradient.secondcolor,
      ]}
      style={styles.container}
    >
      <GradientBorderCard
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={1.5}
      >
        <View style={styles.cardContainer}>
          <ShimmerText
            ref={ref1}
            text={API_MOCK_DATA.seller_name}
            textStyle={styles.sellerName}
          />
          <Divider style={styles.divider} />
          <View style={styles.middleContainer}>
            <View style={styles.flexColumn}>
              <ShimmerText
                ref={ref2}
                text={Strings.AMOUNT_RUPPES.replace(
                  'X',
                  API_MOCK_DATA.outstanding_amount
                )}
                textStyle={styles.outstandingAmount}
              />
              <Text style={styles.totalOutStandingAmount}>
                {Strings.TOTAL_OUTSTANDING_AMOUNT}
              </Text>
            </View>
            <TouchableOpacity style={styles.sideContainer}>
              <Text style={styles.viewAll}>{Strings.VIEW_ALL}</Text>
              <Icon
                name="arrow-circle-right"
                type="font-awesome"
                color="white"
                size={12}
              />
            </TouchableOpacity>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.infoContainer}>
            <IconInfoCard
              header={API_MOCK_DATA.invoices}
              subheader={Strings.NUMBER_INVOICES}
              iconName="document-text-outline"
              iconType="ionicon"
            />
            <Divider style={styles.verticalDivider} />
            <IconInfoCard
              header={API_MOCK_DATA.customers}
              subheader={Strings.NUMBER_CUSTOMERS}
              iconName="user-o"
              iconType="font-awesome"
            />
          </View>
        </View>
      </GradientBorderCard>

    </LinearGradient>
  );
};

// {/* <Carousel
//           vertical={false}
//             loop
//             // autoPlay
//             // autoPlayInterval={200}
            
//             onSnapToItem={(index) => console.log('current index:', index)}
//             style={{backgroundColor: 'red'}}
//             width={widthPercentageToDP(100)}
//             height={widthPercentageToDP(100)/2}
//             data={[1,2,3]}
//             renderItem={({ item, index }) => {
//               return (
//                 <View
//                   style={{backgroundColor: 'white'}}
//                 >
//                   <Text style={{ fontSize: 30 }}>{item}</Text>
//                   {/* <Text>{item.text}</Text> */}
//                 </View>
//               );
//             }}
//           /> */}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
  cardContainer: {
    flexDirection: 'column',
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderRadius: 10,
  },
  sellerName: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
    paddingBottom: hp(1.5),
  },
  divider: { backgroundColor: colors.slateGrey.color },
  middleContainer: {
    flexDirection: 'row',
    paddingVertical: hp(2),
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  flexColumn: { flexDirection: 'column' },
  outstandingAmount: {
    ...fontConfig.default.circularStdBold,
    fontSize: 40,
    color: colors.white.color,
  },
  totalOutStandingAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  sideContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: wp(0.5),
  },
  viewAll: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 10,
    color: colors.white.color,
    paddingRight: wp(1),
  },
  infoContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  verticalDivider: {
    backgroundColor: colors.slateGrey.color,
    width: 0.4,
    height: hp(15),
  },
});
