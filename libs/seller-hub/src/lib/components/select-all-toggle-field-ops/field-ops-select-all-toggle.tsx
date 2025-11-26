import {
  getIsSelectedAll,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../common';
import './field-ops-select-all-toggle.scss';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';

export const SelectAllToggleInHeader: React.FC<{
  handleToggleSelectAll: () => void;
  handleClearSelection?: () => void;
}> = ({ handleToggleSelectAll, handleClearSelection = () => {} }) => {
  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const selectedItemIds = useAppSelector(getSelectedItemIds);
  return (
    <div className="field-ops-select-option-container">
      <TouchableOpacity
        className="field-ops-select-option-container--left"
        onPress={handleToggleSelectAll}
      >
        {isSelectedAll ? (
          <Checked color="#0067FF" width={20} height={20} />
        ) : (
          <Checkbox color="#8C8C8C" width={20} height={20} />
        )}
        <span className="field-ops-select-option-container--left-text font-semibold">
          {isSelectedAll ? 'Unselect All' : 'Select All'}
        </span>
      </TouchableOpacity>
      <span
        className="field-ops-select-option-container--right-text font-semibold"
        onClick={() => {
          if (selectedItemIds?.length === 0) {
            handleClearSelection();
          }
        }}
      >
        {selectedItemIds?.length > 0
          ? `${selectedItemIds.length} Selected`
          : 'Clear'}
      </span>
    </div>
  );
};
