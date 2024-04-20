import { colors, globalStyles } from '../../../styles';
import { Text, TextStyle, View } from 'react-native';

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
        globalStyles.gap8,
        globalStyles.mT16,
      ]}
    >
      {data?.map((item, index) => (
        <View
          key={index}
          style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
        >
          <Box fillColor={item.boxFillColor} size={item.boxSize || 10} />
          <Text
            style={[
              globalStyles.ttHovesMedium12,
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

const Box: React.FC<{ fillColor: string; size: number }> = ({
  fillColor,
  size = 10,
}) => {
  return (
    <View
      style={{
        backgroundColor: fillColor,
        height: size,
        width: size,
      }}
    ></View>
  );
};
