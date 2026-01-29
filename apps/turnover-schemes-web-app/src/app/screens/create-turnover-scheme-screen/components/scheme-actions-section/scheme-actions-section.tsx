import React, {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { Button } from '@mui/material';
import { GetString, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './scheme-actions-section.scss';

export interface Action {
  id: string;
  purchaseQuantity: string;
  points: string;
  quantityMultiplier: boolean;
}

export interface SchemeActionsSectionRef {
  getActions: () => Action[];
}

export interface SchemeActionsSectionProps {
  onChange?: () => void;
  initialActions?: Action[];
}

export const SchemeActionsSection = forwardRef<
  SchemeActionsSectionRef,
  SchemeActionsSectionProps
>((props, ref) => {
  const { onChange, initialActions } = props;
  const [isInitialized, setIsInitialized] = useState(false);
  const [actions, setActions] = useState<Action[]>([
    {
      id: '1',
      purchaseQuantity: '',
      points: '',
      quantityMultiplier: false,
    },
  ]);

  // Initialize with initial actions when editing
  useEffect(() => {
    if (initialActions && initialActions.length > 0 && !isInitialized) {
      setActions(initialActions);
      setIsInitialized(true);
    }
  }, [initialActions, isInitialized]);

  const addAction = () => {
    const newId = String(actions.length + 1);
    setActions([
      ...actions,
      {
        id: newId,
        purchaseQuantity: '',
        points: '',
        quantityMultiplier: false,
      },
    ]);
  };

  const deleteAction = (id: string) => {
    if (actions.length > 1) {
      setActions(actions.filter((action) => action.id !== id));
    }
  };

  const updateAction = (
    id: string,
    field: 'purchaseQuantity' | 'points' | 'quantityMultiplier',
    value: string | boolean
  ) => {
    setActions((prevActions) =>
      prevActions.map((action) =>
        action.id === id ? { ...action, [field]: value } : action
      )
    );
  };

  // Expose data via ref
  useImperativeHandle(ref, () => ({
    getActions: () => actions,
  }));

  // Notify parent when actions state changes - debounced to prevent excessive re-renders
  useEffect(() => {
    if (onChange) {
      const timeoutId = setTimeout(() => {
        onChange();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [actions, onChange]);

  return (
    <div className="scheme-actions-section">
      <div className="scheme-actions-section-header">
        <GetString
          text="Actions"
          fontSize="16px"
          fontStyle="semibold"
          style={{ lineHeight: '22px' }}
        />
        <GetString
          text="Add actions for this scheme"
          fontSize="14px"
          fontColor="#8C8C8C"
          style={{ lineHeight: '20px' }}
        />
      </div>

      <div className="scheme-actions-divider" />

      <div className="scheme-actions-list">
        {actions.map((action, index) => (
          <div key={action.id} className="scheme-action-item">
            <div className="scheme-action-row">
              <div className="scheme-action-field">
                <div className="scheme-action-field-header">
                  <GetString
                    text="Purchase Quantity"
                    fontSize="12px"
                    fontColor="#262626"
                    style={{ lineHeight: '16px' }}
                  />
                  <span className="required-asterisk">*</span>
                  <div className="info-icon">
                    <img
                      src={SHARED_SVGS.InfoIcon as string}
                      alt="info"
                      width={16}
                      height={16}
                      style={{ display: 'block' }}
                    />
                  </div>
                </div>
                <ZoInputText
                  name={`purchaseQuantity-${action.id}`}
                  title=""
                  value={action.purchaseQuantity}
                  placeholder="Ex: 10"
                  onBlur={() => {}}
                  onFocus={() => {}}
                  customZoInputContainerStyle={{
                    width: '300px',
                  }}
                  textFeildStyleProps={{
                    height: '38px',
                  }}
                  inputFieldProps={{
                    name: `purchaseQuantity-${action.id}`,
                    value: action.purchaseQuantity,
                    onChange: (e) =>
                      updateAction(
                        action.id,
                        'purchaseQuantity',
                        e.target.value
                      ),
                    type: 'text',
                    placeholder: 'Ex: 10',
                    style: {
                      padding: '8px',
                      fontSize: '14px',
                    },
                  }}
                />
              </div>

              <div className="scheme-action-field">
                <div className="scheme-action-field-header">
                  <GetString
                    text="Points"
                    fontSize="12px"
                    fontColor="#262626"
                    style={{ lineHeight: '16px' }}
                  />
                  <span className="required-asterisk">*</span>
                  <div className="info-icon">
                    <img
                      src={SHARED_SVGS.InfoIcon as string}
                      alt="info"
                      width={16}
                      height={16}
                      style={{ display: 'block' }}
                    />
                  </div>
                </div>
                <ZoInputText
                  name={`points-${action.id}`}
                  title=""
                  value={action.points}
                  placeholder="1"
                  onBlur={() => {}}
                  onFocus={() => {}}
                  customZoInputContainerStyle={{
                    width: '300px',
                  }}
                  textFeildStyleProps={{
                    height: '38px',
                  }}
                  inputFieldProps={{
                    name: `points-${action.id}`,
                    value: action.points,
                    onChange: (e) =>
                      updateAction(action.id, 'points', e.target.value),
                    type: 'text',
                    placeholder: '1',
                    style: {
                      padding: '8px',
                      fontSize: '14px',
                    },
                  }}
                />
              </div>

              <div className="scheme-action-field scheme-action-multiplier">
                <div className="scheme-action-field-header">
                  <GetString
                    text="Quantity Multiplier"
                    fontSize="12px"
                    fontColor="#262626"
                    style={{ lineHeight: '16px' }}
                  />
                  <div className="info-icon">
                    <img
                      src={SHARED_SVGS.InfoIcon as string}
                      alt="info"
                      width={16}
                      height={16}
                      style={{ display: 'block' }}
                    />
                  </div>
                </div>
                <div className="scheme-action-toggle-container">
                  <ZoSwitch
                    checked={action.quantityMultiplier}
                    onClick={() =>
                      updateAction(
                        action.id,
                        'quantityMultiplier',
                        !action.quantityMultiplier
                      )
                    }
                  />
                </div>
              </div>

              <div className="scheme-action-delete">
                <div
                  className="scheme-action-delete-icon"
                  onClick={() => deleteAction(action.id)}
                >
                  <img
                    src={SHARED_SVGS.CloseIconSmall as string}
                    alt="delete"
                    width={12}
                    height={12}
                    style={{ display: 'block', cursor: 'pointer' }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button
        variant="outlined"
        startIcon={
          <img
            src={SHARED_SVGS.AddCircleBlueOutlined}
            width={16}
            height={16}
            alt=""
          />
        }
        onClick={addAction}
        sx={{
          color: '#32A7E8',
          textTransform: 'none',
          backgroundColor: '#EBF6FD',
          borderColor: '#32A7E8',
          fontSize: '14px',
          marginTop: '0px',
          padding: '6px 12px',
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: '#EBF6FD',
            borderColor: '#32A7E8',
          },
        }}
      >
        <span className="primary-font-semibold">Add Action</span>
      </Button>
    </div>
  );
});
