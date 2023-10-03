import { View, Text as RNText } from 'react-native';
import { PieChart, Pie, Label, Cell, Text } from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import React, { useContext } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
export const GaugeChart = ({ value }) => {
 const {theme } = useContext(ThemeContext);
  const data1 = [
    { value, color: 'lightblue' },
    { value: 100 - value, color: '#ADD219' },
  ];
  const data2 = [
    { value: 24, color: 'lightblue' },
    { value: 74, color: '#F39C26' },
  ];
  const childComponent = () => {
    return (
      <View style={{ flexDirection: 'row', marginHorizontal: 20 }}>
        <View>
          <PieChart width={200} height={90}>
            <Pie
              data={data1}
              dataKey="value"
              startAngle={180}
              endAngle={0}
              innerRadius="60%"
              outerRadius="100%"
              isAnimationActive={false}
            >
              {data1.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <Label
                value={`${value}%`}
                position="center"
                style={{ fontSize: '24px' }}
              />
            </Pie>
            <Text
              x={200}
              y={150}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={24}
            >
              {`${value}% `}
            </Text>
            <Text
              x={250}
              y={150}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={24}
            >
              {'Fulfilment Rate'}
            </Text>
          </PieChart>
          <RNText style={{...theme.fontConfig.regular, fontSize: 14, color: colors.gray.color, textAlign: 'center'}}> Fulfilment Rate</RNText>
        </View>
        <View>
          <PieChart width={200} height={90}>
            <Pie
              data={data2}
              dataKey="value"
              startAngle={180}
              endAngle={0}
              innerRadius="60%"
              outerRadius="100%"
              isAnimationActive={false}
            >
              {data2.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <Label
                value={`${24}%`}
                position="center"
                style={{ fontSize: '24px' }}
              />
            </Pie>
            <Text
              x={200}
              y={150}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={24}
            >
              {`${24}%`}
            </Text>
            <Text
              x={200}
              y={200}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={24}
            >
              {'Fulfilment Rate'}
            </Text>
          </PieChart>
          <RNText style={{...theme.fontConfig.regular, fontSize: 14, color: colors.gray.color, textAlign: 'center'}}> Bounced Rate</RNText>
        </View>
      </View>
    );
  };
  return (
    <WrapperChartComponent
      headerText="Order fullfillment Rate"
      component={childComponent()}
    />
  );
};
