import React from 'react';
import {
  FlexAlignType,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tooltip } from '@rneui/themed';
import { Strings } from '../constants';
import { Text } from '../common';

interface HeaderWithSubProps {
  header: string;
  sub: string;
  headerColor?: string;
  subColor?: string;
  alignContents?: FlexAlignType;
  headerFontStyle?: StyleProp<TextStyle>;
  subFontStyle?: StyleProp<TextStyle>;
  amountFontStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  subContainerStyle?: StyleProp<ViewStyle>;
  isToolTip?: boolean;
  toolTipContent?: JSX.Element;
  toolTipIcon?: React.ReactNode;
  isAmount?: boolean;
  isIcon?: boolean;
  isIconLeft?: boolean;
  icon?: JSX.Element;
  onPress?: () => void;
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  headerColor = colors['lightTheme'].textSecondary,
  subColor = colors['lightTheme'].textPrimary,
  headerFontStyle = globalStyles.ttHovesMedium12,
  subFontStyle = globalStyles.ttHovesMedium14,
  containerStyle,
  toolTipIcon,
  toolTipContent,
  subContainerStyle,
  isToolTip,
  alignContents = 'flex-start',
  isAmount = false,
  amountFontStyle = globalStyles.ttHovesMedium12,
  isIcon = false,
  isIconLeft = false,
  icon,
  onPress,
}) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  const value = isAmount && sub.includes('.') ? sub.split('.') : [];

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
          {
            color: headerColor,
            textAlign: 'right',
          },
          headerFontStyle,
        ]}
      >
        {header}
      </Text>
      <TouchableOpacity
        activeOpacity={1}
        disabled={!isIcon}
        onPress={() => {
          onPress?.();
        }}
        style={[globalStyles.flexRowAlCenter, subContainerStyle]}
      >
        {isIcon && isIconLeft && icon}
        <Text
          style={[
            subFontStyle,
            globalStyles.mT2,
            {
              color: subColor,
            },
          ]}
        >
          {isAmount && value.length > 0 ? value[0] : sub}
          {isAmount && value.length > 0 && (
            <Text style={amountFontStyle}>
              {value[1] ? `.${value[1]}` : Strings.DECIMAL}
            </Text>
          )}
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
        {isIcon && !isIconLeft && icon}
      </TouchableOpacity>
    </View>
  );
};
