import { SVGS } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  CustomSvg,
  TagStyle,
  Tag,
} from '@zonofi/shared';
import React, { useContext } from 'react';

export interface OrderTypeTagProps {
  orderType: string;
}

interface OrderTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    svgRight?: any;
    theme: TagStyle;
  };
}

export const OrderTypeTag: React.FC<OrderTypeTagProps> = ({ orderType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const orderTypeConfig: OrderTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: 'Manual Order',
      svg: SVGS.SearchProperty,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: 'Upload Order',
      svg: SVGS.UploadFile,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: 'Email Order',
      svg: SVGS.Bot,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.email,
    },
  };

  const config = orderTypeConfig[orderType]!;
  const theming = config.theme;

  if (!config) {
    return null;
  }

  return (
    <Tag
      label={config.label}
      style={theming}
      iconLeft={<CustomSvg svg={config.svg} colors={{ fill: theming?.text }} />}
      iconRight={
        config.svgRight ? (
          <CustomSvg svg={config.svgRight} colors={{ fill: theming?.text }} />
        ) : undefined
      }
    />
  );
};

export default OrderTypeTag;
