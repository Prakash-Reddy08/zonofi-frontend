import React from 'react';
import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tooltip } from '@rneui/themed';

interface HeaderWithSubProps {
  header: string;
  sub: string;
  headerColor?: string;
  subColor?: string;
  subPositionEnd?: boolean;
  headerFontStyle?: StyleProp<TextStyle>;
  subFontStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  isToolTip?: boolean;
  toolTipContent?: React.ReactNode;
  toolTipIcon?: React.ReactNode;
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  headerColor = colors['lightTheme'].textSecondary,
  subColor = colors['lightTheme'].textPrimary,
  subPositionEnd = true,
  headerFontStyle = globalStyles.poppinMedium12,
  subFontStyle = globalStyles.poppinMedium16,
  containerStyle,
  toolTipIcon,
  toolTipContent,
  isToolTip,
}) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);
  return (
    <View style={[globalStyles.flexColumn, containerStyle]}>
      <Text
        style={[
          headerFontStyle,
          {
            color: headerColor,
          },
        ]}
      >
        {header}
      </Text>
      <View style={[globalStyles.flexRowAlCenterJcCenter]}>
        <Text
          style={[
            subFontStyle,
            globalStyles.mT2,
            {
              alignSelf: subPositionEnd ? 'flex-end' : 'flex-start',
            },
            {
              color: subColor,
            },
          ]}
        >
          {sub}
        </Text>
        {isToolTip && (
          <View style={[globalStyles.flexRow, globalStyles.mL4]}>
            <Tooltip
              visible={tooltipOpen}
              onOpen={() => {
                setTooltipOpen(true);
              }}
              onClose={() => {
                setTooltipOpen(false);
              }}
              skipAndroidStatusBar={true}
              // @ts-ignore
              popover={toolTipContent}
            >
             {toolTipIcon}
          </Tooltip>
          </View>
        )}
      </View>
    </View>
  );
};
