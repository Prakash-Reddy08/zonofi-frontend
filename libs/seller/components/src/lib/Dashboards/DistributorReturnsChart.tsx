import React, { useContext, useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import { Animated } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';

interface Props {
  scrollPosition: Animated.Value;
}
export interface SelectDateRange {
  startDate: Date,
  endDate: Date
}

export const DistributorReturnsChart: React.FC<Props> = ({
  scrollPosition,
}) => {
  const [isAnimationActive, setIsAnimationActive] = React.useState(false);
  const [position, setPosition] = React.useState(0);
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [dateSelectionRange, setDateSelectionRange] = useState<SelectDateRange>();

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

  const { theme } = useContext(ThemeContext);
  const data = [
    { name: 'Pankaj', x: 42, y: 23, z: 122, total: 187 },
    { name: 'Arun', x: 22, y: 3, z: 73, total: 98 },
    { name: 'Kaushik', x: 13, y: 15, z: 32, total: 60 },
    { name: 'Manika', x: 44, y: 35, z: 23, total: 102 },
    { name: 'Rakesh', x: 35, y: 45, z: 20, total: 100 },
    { name: 'Alkeya', x: 62, y: 25, z: 29, total: 116 },
    { name: 'Geeta', x: 37, y: 17, z: 61, total: 115 },
    { name: 'Haishi', x: 28, y: 32, z: 45, total: 105 },
    { name: 'Teja', x: 19, y: 43, z: 93, total: 155 },
    { name: 'Ramesh', x: 93, y: 32, z: 42, total: 167 },
    { name: 'Gokul', x: 19, y: 43, z: 93, total: 155 },
    { name: 'Yadi', x: 93, y: 32, z: 42, total: 167 },
  ];

  const legends = { x: 'Approved', y: 'Rejected', z: 'To Be Approved' };

  React.useEffect(() => {
    scrollPosition.addListener(({ value }) => {
      console.log(value, 'scrollPosition');
      if (value > position) {
        setIsAnimationActive(true);
      } else {
        setIsAnimationActive(false);
      }
    });

    return () => {
      scrollPosition.removeAllListeners();
    };
  }, []);

  return (
    <></>
    // <WrapperChartComponent
    //   onLayout={(event) => {
    //     setPosition(event.nativeEvent.layout.y);
    //   }}
    //   headerText="Top 12 Distributors Returns"
    //   component={
    //     <ResponsiveContainer width={'100%'} height={400} debounce={50}>
    //       <BarChart data={data}>
    //         <CartesianGrid vertical={false} />
    //         <XAxis
    //           style={{ ...theme.fontConfig.regular, fontSize: 12 }}
    //           tickLine={false}
    //           axisLine={false}
    //           dataKey="name"
    //           fontSize={10}
    //           interval={0}
    //         />
    //         <YAxis
    //           tickLine={false}
    //           style={{ ...theme.fontConfig.regular, fontSize: 12 }}
    //           axisLine={false}
    //         />
    //         <Bar barSize={40} dataKey="x" stackId="a" fill="#5995C7">
    //           <LabelList
    //             dataKey="x"
    //             position="inside"
    //             fill="#fff"
    //             fontSize={12}
    //           />
    //         </Bar>
    //         <Bar dataKey="y" stackId="a" fill="#93CEFF">
    //           <LabelList
    //             dataKey="y"
    //             position="inside"
    //             fill="#000"
    //             fontSize={12}
    //           />
    //         </Bar>
    //         {isAnimationActive && (
    //           <Bar
    //             animationDuration={2000}
    //             isAnimationActive={isAnimationActive}
    //             animationEasing="ease-out"
    //             dataKey="z"
    //             stackId="a"
    //             fill="#D8EDFF"
    //           >
    //             <LabelList
    //               dataKey="z"
    //               position="inside"
    //               fill="#000"
    //               fontSize={12}
    //             />
    //           </Bar>
    //         )}
    //         <Legend
    //           verticalAlign="top"
    //           height={36}
    //           content={({ payload }) => (
    //             <div style={{ display: 'flex', flexDirection: 'row' }}>
    //               {/* @ts-ignore */}
    //               {payload.map(({ color, dataKey }) => (
    //                 <>
    //                   <div
    //                     style={{
    //                       height: 10,
    //                       width: 10,
    //                       backgroundColor: color,
    //                       marginRight: 2,
    //                     }}
    //                   />
    //                   <div style={{ fontSize: 10, marginRight: 10 }}>
    //                     {legends[dataKey]}
    //                   </div>
    //                 </>
    //               ))}
    //             </div>
    //           )}
    //         />
    //       </BarChart>
    //     </ResponsiveContainer>
    //   }
    // />
  );
};
