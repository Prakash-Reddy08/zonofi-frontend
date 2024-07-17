/* eslint-disable-next-line */
import { titleTruncate } from '@zonofi/common';
import {
  ReturnsTooltipTagsEnum,
  ThemeContext,
  TooltipStyle,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';

export interface ReturnTooltipTagProps {
  tagType: string;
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
  letterSpacing,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const returnToolTipConfig: ReturnTypeConfig = {
    [ReturnsTooltipTagsEnum.ACCEPTED]: {
      label: 'Accepted',
      svg: (
        <Icon
          type={'font-awesome'}
          name={'check-circle'}
          size={12}
          style={[
            styles.errorMsgWarningIcon,
            { color: theme?.returnTooltipTags?.accepted?.text },
          ]}
        />
      ),
      theme: theme.returnTooltipTags.accepted,
    },
    [ReturnsTooltipTagsEnum.REJECTED]: {
      label: 'Rejected',
      svg: (
        <Icon
          type={'antdesign'}
          name={'closecircle'}
          size={12}
          style={[
            styles.errorMsgWarningIcon,
            { color: theme?.returnTooltipTags?.rejected?.text },
          ]}
        />
      ),
      theme: theme.returnTooltipTags.rejected,
    },
    [ReturnsTooltipTagsEnum.TEMPLATE_NOT_FOUND]: {
      label: 'Template not found',
      svg: (
        <Icon
          type={'font-awesome'}
          name={'file-text'}
          size={12}
          style={[
            styles.errorMsgWarningIcon,
            { color: theme?.returnTooltipTags?.rejected?.text },
          ]}
        />
      ),
      theme: theme.returnTooltipTags.templateNotFound,
    },
    [ReturnsTooltipTagsEnum.TICKET_CREATED]: {
      label: 'Ticket Created',
      svg: (
        <Icon
          type={'font-awesome'}
          name={'ticket'}
          size={12}
          style={[
            styles.errorMsgWarningIcon,
            { color: theme?.returnTooltipTags?.ticketCreated?.text },
          ]}
        />
      ),
      theme: theme.returnTooltipTags.ticketCreated,
    },
  };
  const config = returnToolTipConfig[tagType]!;
  const theming = config?.theme;
  const iconLeft = config.svg;
  const iconRight = config.svgRight;
  const label = config.label;

  if (!config) {
    return null;
  }
  return (
    <View style={[styles.container]}>
      {iconLeft}
      <Text
        style={[
          variant === 'small'
            ? theme.fontConfig.semiBold
            : theme.fontConfig.bold,
          {
            color: theming.text,
            fontSize: fontSize,
            marginHorizontal: 4,
          },
        ]}
      >
        {truncate ? titleTruncate(label, truncate) : label}
      </Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 4,
    marginVertical: 4,
    alignItems: 'center',
  },
  errorMsgWarningIcon: {
    marginRight: 2,
  },
});

export default ReturnTooltipTag;
