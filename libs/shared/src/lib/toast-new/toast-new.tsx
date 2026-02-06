import React, { useEffect } from 'react';
import classNames from 'classnames';
import './toast-new.scss';
import { SHARED_SVGS } from '../assets';

export enum MultiToastType {
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
export interface ToastNewProps {
  open: boolean;
  onClose: () => void;
  message: string;
  type: MultiToastType;
}

export const ToastNew: React.FC<ToastNewProps> = ({
  open,
  onClose,
  message,
  type = 'success',
}) => {
  useEffect(() => {
    if (!open) {
      return () => {};
    }
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={classNames('toast-new', `toast-new--${type}`)}>
      <span className="toast-new__icon" aria-hidden="true">
        {type === MultiToastType.SUCCESS ? (
          <img src={SHARED_SVGS.SuccessTickIcon} alt="" />
        ) : (
          <img src={SHARED_SVGS.CrossIconCircleRed} alt="" />
        )}
      </span>
      <span className="primary-font-regular toast-new__message">{message}</span>
    </div>
  );
};

export default ToastNew;
