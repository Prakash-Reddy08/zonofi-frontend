import React from 'react';
import {
  FlexAlignType,
  StyleProp,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Tooltip } from '@rneui/themed';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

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
  isToolTip?: boolean;
  toolTipContent?: JSX.Element;
  toolTipIcon?: React.ReactNode;
  isAmount?: boolean;
  isLoading?: boolean;
}
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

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
  isAmount = false,
  amountFontStyle = globalStyles.poppinMedium12,
  isLoading = false,
}) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const value = isAmount && sub.includes('.') ? sub.split('.') : [];

  React.useEffect(() => {
    setTimeout(() => {
      setVisible(!isLoading);
    }, 800);
  }, [isLoading]);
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
        <ShimmerPlaceholder
          visible={visible}
          height={20}
          width={ACTUAL_WIDTH * 0.2}
          style={[globalStyles.borderRd8]}
        >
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
        </ShimmerPlaceholder>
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
