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
  type: string;
  category: 'Order' | 'Return';
}

interface OrderTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    svgRight?: any;
    theme: TagStyle;
  };
}

export const OrderTypeTag: React.FC<OrderTypeTagProps> = ({
  type,
  category,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const orderTypeConfig: OrderTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: `Manual ${category}`,
      svg: SVGS.SearchProperty,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: `Upload ${category}`,
      svg: SVGS.UploadFile,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: `Email ${category}`,
      svg: SVGS.Bot,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.email,
    },
  };

  const config = orderTypeConfig[type];
  const theming = config?.theme;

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
