/* eslint-disable-next-line */
import { SVGS } from '@zonofi/commerce-design-system';
import {
  ReturnsTooltipTagsEnum,
  ThemeContext,
  TooltipStyle,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';


export interface ReturnTooltipTagProps {
  tagType: string
  variant?: 'small' | 'default';
  fontSize?: number;
  truncate?: number;
  letterSpacing?: boolean;


}

interface ReturnTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    svgRight?: any;
    theme: TooltipStyle;
  };
}


export const ReturnTooltipTag: React.FC<ReturnTooltipTagProps> = ({
  tagType,
  variant = 'small',
  fontSize = 12,
  truncate,
  letterSpacing
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const returnToolTipConfig: ReturnTypeConfig = {
    [ReturnsTooltipTagsEnum.ACCEPTED]: {
      label: 'Accepted',
      svg: SVGS.rightArrowCircleIconActive,
      theme: theme.returnTooltipTags.accepted,
    },
    [ReturnsTooltipTagsEnum.REJECTED]: {
      label: 'Rejected',
      svg: SVGS.CloseIcon,
      theme: theme.returnTooltipTags.rejected,
    },
    [ReturnsTooltipTagsEnum.TEMPLATE_NOT_FOUND]: {
      label: 'Template not found',
      svg: SVGS.Bot,
      theme: theme.returnTooltipTags.templateNotFound,
    },
    [ReturnsTooltipTagsEnum.TICKET_CREATED]: {
      label: 'Ticket Created',
      svg: SVGS.Bot,
      theme: theme.returnTooltipTags.ticketCreated,
    },
  };
  const config = returnToolTipConfig[tagType]!;
  const theming = config?.theme;
  const iconLeft = config.svg
  const iconRight = config.svgRight
  const label = config.label

  if (!config) {
    return null;
  }
  return (
    <View
      style={[
        styles.container,
      ]}
    >
      <Image
        source={{ uri: iconLeft }}
        style={{
          width: 10,
          height: 10,
        }}
      />
      <Text
        style={[
          variant === 'small'
            ? theme.fontConfig.semiBold
            : theme.fontConfig.bold,
          {
            color: theming.text, 
            fontSize: fontSize,
            marginHorizontal: 4
          },
        ]}
      >
        {truncate ? titleTruncate(label, truncate) : label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 4,
    marginVertical: 4,
    alignItems: 'center',

  },
});

export default ReturnTooltipTag;
