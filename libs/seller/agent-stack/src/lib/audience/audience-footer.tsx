import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import ClearIcon from '@mui/icons-material/Clear';

interface AudienceFooterProps {
  selectedCount: number;
  onClearSelection: () => void;
  isLoading?: boolean;
  onAction: () => void;
  isExclude: boolean;
  onCloseSelection: () => void;
}

export const AudienceFooter: React.FC<AudienceFooterProps> = ({
  selectedCount,
  onClearSelection,
  isLoading = false,
  onAction,
  isExclude,
  onCloseSelection,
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
      <div className="agent-audience-footer-right">
        <ZoButton
          onClick={onAction}
          isLoading={isLoading}
          label={isExclude ? 'Exclude' : 'Include'}
          variant={isExclude ? 'primaryDanger' : 'primary'}
          disabled={selectedCount === 0}
          startIcon={<SHARED_SVGS.MinusComponent height={20} width={20} />}
          className="update-button"
        />
        <ClearIcon
          fontSize="medium"
          sx={{ color: '#ffffff', cursor: 'pointer' }}
          onClick={onCloseSelection}
        />
      </div>
    </div>
  );
};
