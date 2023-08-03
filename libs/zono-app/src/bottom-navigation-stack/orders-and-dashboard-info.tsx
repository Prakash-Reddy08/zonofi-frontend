import { Dimensions, View } from 'react-native';
import { SectionSlider } from './section-slider';

import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import React from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { BarChart } from 'react-native-chart-kit';
import { ChartConfig } from 'react-native-chart-kit/dist/HelperTypes';

const SAFE_MARGINS = 32;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
const BUTTON_WIDTH = WIDTH / 2;
interface OrdersAndDashboardInfoProps {}

export const OrdersAndDashboardInfo: React.FC<
  OrdersAndDashboardInfoProps
> = () => {
  // const chartConfig: ChartConfig = {
  //   backgroundGradientFrom: '#000000',
  //   backgroundGradientFromOpacity: 1,
  //   backgroundGradientTo: '#ffffff',
  //   backgroundColor: 'transparent',
  //   backgroundGradientToOpacity: 1,
  //   fillShadowGradientFrom: 'red',
  //   fillShadowGradientFromOpacity: 0,
  //   fillShadowGradientTo: 'blue',
  //   fillShadowGradientToOpacity: 1,
  //   color: (opacity) => `red`,
  //   strokeWidth: 1, // optional, default 3
  //   barPercentage: 0.8,
  //   useShadowColorFromDataset: false,
  //   // propsForDots: {
  //   //   r: '',
  //   // },
  //   // propsForBackgroundLines: {
  //   //   stroke: 'black',
  //   //   strokeDasharray: '',
  //   //   strokeDashoffset: 15,
  //   // },
  // };
  const chartConfig = {
    backgroundGradientFrom: '#1E2923',
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: '#08130D',
    backgroundGradientToOpacity: 0.5,
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
  };
  const screenWidth = Dimensions.get('screen').width;
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        data: [23, 18, 22, 19],
      },
    ],
  };
  const x = useSharedValue(0);
  const sliderRef = React.useRef(null);
  const onNextClick = async (index: number) => {
    setTimeout(() => {
      //@ts-ignore
      sliderRef?.current.scrollTo({
        index: index,
        animated: true,
      });
    }, 20);
  };
  return (
    <View style={{ marginHorizontal: 16 }}>
      <SectionSlider
        sideEffects={onNextClick}
        sharedValue={x}
        firstSectionText="Track Orders"
        secondSectionText="Dashboards"
      />
      <Carousel
        data={[1, 2]}
        ref={sliderRef}
        vertical={false}
        width={WIDTH - 10}
        loop={false}
        pagingEnabled
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
        onScrollEnd={(index) => {
          if (index === 0) {
            x.value = withSpring(0);
          } else {
            x.value = withSpring(BUTTON_WIDTH);
          }
        }}
        renderItem={({ item }) => {
          if (item === 1) {
            return (
              <View style={{ flex: 1 }}>
                <LatestInvoiceCard />
                <LatestReturnCard />
              </View>
            );
          } else {
            return (
              <BarChart
                data={data}
                width={screenWidth - 32}
                height={300}
                yAxisLabel=""
                yAxisSuffix="%"
                chartConfig={chartConfig}
                fromZero
                segments={6}
              />
            );
          }
        }}
      />
    </View>
  );
};
