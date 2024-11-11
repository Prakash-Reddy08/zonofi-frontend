import { colors, globalStyles } from '../../../styles';
import { TextStyle, View } from 'react-native';
import { Text } from '../../../common';

interface Props {
  data: { boxFillColor: string; boxSize?: number; label: string }[];
  textStyle?: TextStyle;
}
export const ChartLegend: React.FC<Props> = ({ data, textStyle = {} }) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.alignSelfFlexStart,
        globalStyles.pH6,
      ]}
    >
      {data?.map((item, index) => (
        <View
          key={index}
          style={[
            globalStyles.flexRowAlCenter,
            index !== 0 && globalStyles.mL28,
          ]}
        >
          <Box fillColor={item.boxFillColor} size={item.boxSize || 10} />
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mL10,
              { color: colors['lightTheme'].textPrimaryGrey },
              textStyle,
            ]}
          >
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
};

export const Box: React.FC<{ fillColor: string; size: number }> = ({
  fillColor,
  size = 10,
}) => {
  return (
    <View
      style={{
        backgroundColor: fillColor,
        height: size,
        width: size,
        borderRadius: 2,
      }}
    ></View>
  );
};
