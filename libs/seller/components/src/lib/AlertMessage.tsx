import React from 'react';
import { dispatch, showToast, ErrorVariants } from '@zonofi/seller-rtk-store';

export const AlertMessage = (
  title,
  msg,
  isSuccess = false,
  duration = 8000,
  notify = false,
  linkThread = '',
  warning = false
) => {
  console.log(title, msg, isSuccess, duration, notify, linkThread);
  let isSucessOrError = isSuccess
    ? ErrorVariants.SUCCESS
    : warning
      ? ErrorVariants.WARNING
      : ErrorVariants.DANGER;
  let colorCode = notify ? ErrorVariants.NEUTRAL : isSucessOrError;

  dispatch(
    showToast({
      canDisplay: true,
      message: msg,
      responseStatus: title,
      type: colorCode,
    })
  );
};
