import { View, Text as RNText } from 'react-native';
import { PieChart, Pie, Label, Cell, Text } from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import React, { useContext } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
export const GaugeChart = () => {
  const { theme } = useContext(ThemeContext);
  const value1 = 75;
  const value2 = 24;
  const data1 = [
    { value: value1, color: '#ADD219' },
    { value: 100 - value1, color: '#F3F4F6' },
  ];
  const data2 = [
    { value: value2, color:  '#F39C26'  },
    { value: 100 - value2, color: '#F3F4F6' },
  ];

  const childComponent = () => {
    return (
      <View style={{ flexDirection: 'row', justifyContent:'space-between' }}>
        <View>
          <PieChart  width={250} height={300}>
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
                value={`${value1}%`}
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
              {`${value1}% `}
            </Text>
          </PieChart>
          <RNText
            style={{
              ...theme.fontConfig.regular,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Fulfilment Rate
          </RNText>
        </View>
        <View>
          <PieChart width={250} height={300}>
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
                value={`${value2}%`}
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
              {`${value2}%`}
            </Text>
          </PieChart>
          <RNText
            style={{
              ...theme.fontConfig.regular,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Bounced Rate
          </RNText>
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
