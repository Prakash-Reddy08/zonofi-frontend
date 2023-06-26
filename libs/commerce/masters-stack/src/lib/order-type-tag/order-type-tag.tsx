import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  customizeSvg,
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
  };
}

const orderTypeConfig: OrderTypeConfig = {
  [OrderImportSourceEnum.MANUAL]: {
    label: 'Manual Order',
    svg: SVGS.SearchProperty,
  },
  [OrderImportSourceEnum.UPLOAD]: {
    label: 'Upload Order',
    svg: SVGS.UploadFile,
    svgRight: SVGS.Info,
  },
  [OrderImportSourceEnum.EMAIL]: {
    label: 'Email Order',
    svg: SVGS.Bot,
    svgRight: SVGS.Info,
  },
};

export const OrderTypeTag: React.FC<OrderTypeTagProps> = ({ orderType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const config = orderTypeConfig[orderType]!;
  const theming = theme.orderTypeTags[orderType?.toLowerCase()]!;

  if (!config) {
    return null;
  }

  return (
    <Tag
      label={config.label}
      style={theming}
      iconLeft={<>{customizeSvg(config.svg, { fill: theming?.text })}</>}
      iconRight={
        config.svgRight && (
          <>{customizeSvg(config.svgRight, { fill: theming?.text })}</>
        )
      }
    />
  );
};

export default OrderTypeTag;
