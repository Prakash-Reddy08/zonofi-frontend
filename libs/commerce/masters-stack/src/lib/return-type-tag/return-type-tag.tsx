/* eslint-disable-next-line */
import { SVGS } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  CustomSvg,
  TagStyle,
  Tag,
} from '@zonofi/shared';
import React, { useContext } from 'react';

export interface ReturnTypeTagProps {
  returnType: string;
}

interface ReturnTypeConfig {
  [key: string]: {
    label: string;
    svg: any;
    svgRight?: any;
    theme: TagStyle;
  };
}

export const ReturnTypeTag: React.FC<ReturnTypeTagProps> = ({ returnType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const returnTypeConfig: ReturnTypeConfig = {
    [OrderImportSourceEnum.MANUAL]: {
      label: 'Manual Retrun',
      svg: SVGS.SearchProperty,
      theme: theme.orderTypeTags.manual,
    },
    [OrderImportSourceEnum.UPLOAD]: {
      label: 'Upload Return',
      svg: SVGS.UploadFile,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.upload,
    },
    [OrderImportSourceEnum.EMAIL]: {
      label: 'Email Return',
      svg: SVGS.Bot,
      svgRight: SVGS.Info,
      theme: theme.orderTypeTags.email,
    },
  };
  const config = returnTypeConfig[returnType]!;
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
}

export default ReturnTypeTag;
