import { SVGS, Tag } from '@zonofi/commerce-design-system';
import {
  OrderImportSourceEnum,
  ThemeContext,
  customizeSvg,
} from '@zonofi/shared';
import React, { useContext } from 'react';

/* eslint-disable-next-line */
export interface OrderTypeTagProps {
  orderType: string;
}

export const OrderTypeTag: React.FC<OrderTypeTagProps> = ({ orderType }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  switch (orderType) {
    case OrderImportSourceEnum.SEARCH:
      return (
        <Tag
          label="Manual Order"
          style={theme.orderTypeTags.manual}
          iconLeft={
            <>
              {customizeSvg(SVGS.SearchProperty, {
                fill: theme.orderTypeTags.manual.text,
              })}
            </>
          }
        />
      );
    case OrderImportSourceEnum.UPLOAD:
      return (
        <Tag
          label="Upload Order"
          style={theme.orderTypeTags.upload}
          iconLeft={
            <>
              {customizeSvg(SVGS.UploadFile, {
                fill: theme.orderTypeTags.upload.text,
              })}
            </>
          }
          iconRight={
            <>
              {customizeSvg(SVGS.Info, {
                fill: theme.orderTypeTags.upload.text,
              })}
            </>
          }
        />
      );
    case OrderImportSourceEnum.EMAIL:
      return (
        <Tag
          label="Email Order"
          style={theme.orderTypeTags.automated}
          iconLeft={
            <>
              {customizeSvg(SVGS.Bot, {
                fill: theme.orderTypeTags.automated.text,
              })}
            </>
          }
          iconRight={
            <>
              {customizeSvg(SVGS.Info, {
                fill: theme.orderTypeTags.automated.text,
              })}
            </>
          }
        />
      );
    default:
      return null;
  }
};

export default OrderTypeTag;
