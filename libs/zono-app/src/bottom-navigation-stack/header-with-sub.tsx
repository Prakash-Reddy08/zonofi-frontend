import React from 'react';
import {
  FlexAlignType,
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
  alignContents?: FlexAlignType;
  headerFontStyle?: StyleProp<TextStyle>;
  subFontStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  isToolTip?: boolean;
  toolTipContent?: JSX.Element;
  toolTipIcon?: React.ReactNode;
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  headerColor = colors['lightTheme'].textSecondary,
  subColor = colors['lightTheme'].textPrimary,
  headerFontStyle = globalStyles.poppinMedium12,
  subFontStyle = globalStyles.poppinMedium16,
  containerStyle,
  toolTipIcon,
  toolTipContent,
  isToolTip,
  alignContents = 'flex-start',
}) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);
  return (
    <View
      style={[
        globalStyles.flexColumn,
        containerStyle,
        { alignItems: alignContents },
      ]}
    >
      <Text
        style={[
          headerFontStyle,
          {
            color: headerColor,
            textAlign: 'right',
          },
        ]}
      >
        {header}
      </Text>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            subFontStyle,
            globalStyles.mT2,
            {
              color: subColor,
            },
          ]}
        >
          {sub}
        </Text>
        {isToolTip && (
          <View style={[globalStyles.mL4]}>
            <Tooltip
              visible={tooltipOpen}
              onOpen={() => {
                setTooltipOpen(true);
              }}
              onClose={() => {
                setTooltipOpen(false);
              }}
              skipAndroidStatusBar={true}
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
