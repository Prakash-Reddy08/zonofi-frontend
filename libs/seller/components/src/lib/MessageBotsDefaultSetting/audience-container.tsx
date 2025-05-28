import React from 'react';
import { ZoButton } from '@zonofi/zo-components';
import './audience-container.scss';
import { SHARED_SVGS } from '@zonofi/shared';
interface AudienceContainerProps {
  heading?: string;
  icon?: string;
  children?: React.ReactNode;
  onAdd?: () => void;
  onClear?: () => void;
  className?: string;
  hideClear?: boolean;
}
export const AudienceContainer: React.FC<AudienceContainerProps> = ({
  heading = 'Segments',
  icon,
  children,
  onAdd,
  onClear,
  className = '',
  hideClear = false,
}) => {
  return (
    <div className={`audience-container ${className}`}>
      <div className="audience-header">
        <div className="audience-title">
          {icon && <img src={icon} alt="icon" />}
          <h3 className="primary-font-semibold">{heading}</h3>
        </div>
        <div className="audience-actions">
          {!hideClear && onClear && (
            <ZoButton
              onClick={onClear}
              label="Clear"
              variant="secondaryDanger"
              className="audience-action-button"
              size="small"
              startIcon={
                <img
                  src={SHARED_SVGS.DeleteIconRed}
                  alt=""
                  height={16}
                  width={16}
                />
              }
            />
          )}
          <div className="audience-action-divider" />
          {onAdd && (
            <ZoButton
              onClick={onAdd}
              label="Add"
              variant="secondary"
              className="audience-action-button"
              size="small"
              startIcon={
                <img
                  src={SHARED_SVGS.AddCircleIconBlue}
                  height={16}
                  width={16}
                  alt=""
                />
              }
            />
          )}
        </div>
      </div>

      <div className="audience-content">{children}</div>
    </div>
  );
};
