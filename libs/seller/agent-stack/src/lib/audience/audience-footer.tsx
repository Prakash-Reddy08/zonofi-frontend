import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AudienceFooterProps {
  selectedCount: number;
  onClearSelection: () => void;
  isLoading?: boolean;
  onAction: () => void;
  isExclude: boolean;
}

export const AudienceFooter: React.FC<AudienceFooterProps> = ({
  selectedCount,
  onClearSelection,
  isLoading = false,
  onAction,
  isExclude,
}) => {
  return (
    <div className="agent-audience-footer primary-font-regular">
      <div className="agent-audience-footer-left">
        <span className="selection-info">{`${selectedCount} Customers Selected`}</span>
        {selectedCount !== 0 && (
          <button className="clear-selection" onClick={onClearSelection}>
            Clear Selection
          </button>
        )}
      </div>
      <div className="right">
        <ZoButton
          onClick={onAction}
          isLoading={isLoading}
          label={isExclude ? 'Exclude' : 'Include'}
          variant={isExclude ? 'primaryDanger' : 'primary'}
          disabled={selectedCount === 0}
          startIcon={<SHARED_SVGS.MinusComponent height={20} width={20} />}
        />
      </div>
    </div>
  );
};
