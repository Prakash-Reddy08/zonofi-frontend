import { SVGS } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  CustomSvg,
  TagStyle,
  Tag,
  CustomPopUp,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

export interface OrderTypeTagProps {
  orderType: string;
  fileDetails?: JSX.Element;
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
  orderType,
  fileDetails,
}) => {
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
          fileDetails ? (
            <CustomPopUp
              icon={
                <CustomSvg
                  svg={config.svgRight}
                  colors={{ fill: theming?.text }}
                />
              }
              event="hover"
              arrow={true}
              content={
                <View
                  style={[
                    { backgroundColor: theme.primary },
                    {
                      paddingVertical: 16,
                      maxWidth: 250,
                      shadowColor: colors.black.color,
                      shadowOpacity: 0.08,
                      shadowRadius: 12,
                      shadowOffset: { height: 4, width: 0 },
                    },
                  ]}
                >
                  {fileDetails}
                </View>
              }
            />
          ) : (
            <CustomSvg svg={config.svgRight} colors={{ fill: theming?.text }} />
          )
        ) : undefined
      }
    />
  );
};

export default OrderTypeTag;
