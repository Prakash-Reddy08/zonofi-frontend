import React, {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { Button } from '@mui/material';
import {
  GetString,
  ZoInputText,
  ZoSwitch,
  ZoSelect,
} from '@zonofi/zo-components';
import { CustomSvg, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { convertCamelCaseToRegularCase } from '@zonofi/common';
import './scheme-actions-section.scss';

export interface Action {
  id: string;
  purchaseQuantity: string;
  // Point-based fields
  points?: string;
  quantityMultiplier?: boolean;
  // Value-based fields
  evaluationRule?: string; // 'INVOICE_LINE_ITEM_TOTAL' | 'CUSTOM_CONSIDERATION'
  rewardAmount?: string;
}

export interface SchemeActionsSectionRef {
  getActions: () => Action[];
}

export interface SchemeActionsSectionProps {
  onChange?: () => void;
  initialActions?: Action[];
  isPointBased?: boolean; // Add scheme type prop
}

export const SchemeActionsSection = forwardRef<
  SchemeActionsSectionRef,
  SchemeActionsSectionProps
>((props, ref) => {
  const { onChange, initialActions, isPointBased = true } = props;
  const [isInitialized, setIsInitialized] = useState(false);
  const [actions, setActions] = useState<Action[]>([
    {
      id: '1',
      purchaseQuantity: '',
      ...(isPointBased
        ? { points: '', quantityMultiplier: false }
        : { evaluationRule: '', rewardAmount: '' }),
    },
  ]);

  // Evaluation rule options for value-based schemes
  const evaluationRuleOptions = [
    {
      label: 'Consider invoice line item total value',
      value: 'INVOICE_LINE_ITEM_TOTAL',
    },
    { label: 'Custom consideration value', value: 'CUSTOM_CONSIDERATION' },
  ];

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
        ...(isPointBased
          ? { points: '', quantityMultiplier: false }
          : { evaluationRule: '', rewardAmount: '' }),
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
    field:
      | 'purchaseQuantity'
      | 'points'
      | 'quantityMultiplier'
      | 'evaluationRule'
      | 'rewardAmount',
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
    getActions: () => {
      return actions;
    },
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
          text={
            isPointBased
              ? 'Define how many points a buyer earns for specific purchase quantities.'
              : 'Define reward rules based on purchase quantity and invoice value.'
          }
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
              {/* Purchase Quantity - Common for both types */}
              <div className="scheme-action-field scheme-action-field-fixed">
                {index === 0 && (
                  <div className="scheme-action-field-header">
                    <GetString
                      text="Purchase Quantity"
                      fontSize="12px"
                      fontColor="#262626"
                      style={{ lineHeight: '16px' }}
                    />
                    <span className="required-asterisk">*</span>
                    <div className="info-icon">
                      <Tooltip
                        title="The minimum quantity a buyer must purchase for this rule to apply."
                        arrow
                      >
                        <img
                          src={SHARED_SVGS.InfoIcon as string}
                          alt="info"
                          width={16}
                          height={16}
                          style={{ display: 'block' }}
                        />
                      </Tooltip>
                    </div>
                  </div>
                )}
                <ZoInputText
                  name={`purchaseQuantity-${action.id}`}
                  title=""
                  value={action.purchaseQuantity}
                  placeholder="Ex: 10"
                  onBlur={() => {}}
                  onFocus={() => {}}
                  customZoInputContainerStyle={{
                    width: '100%',
                  }}
                  textFeildStyleProps={{
                    height: '38px',
                    borderRadius: '6px',
                  }}
                  inputFieldProps={{
                    name: `purchaseQuantity-${action.id}`,
                    value: action.purchaseQuantity,
                    onChange: (e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      updateAction(action.id, 'purchaseQuantity', value);
                    },
                    type: 'text',
                    inputMode: 'numeric',
                    placeholder: 'Ex: 10',
                    style: {
                      padding: '8px',
                      fontSize: '14px',
                      lineHeight: '20px',
                      borderRadius: '6px',
                    },
                  }}
                />
              </div>

              {isPointBased ? (
                <>
                  {/* Points - Point-based only */}
                  <div className="scheme-action-field scheme-action-field-fixed">
                    {index === 0 && (
                      <div className="scheme-action-field-header">
                        <GetString
                          text="Points"
                          fontSize="12px"
                          fontColor="#262626"
                          style={{ lineHeight: '16px' }}
                        />
                        <span className="required-asterisk">*</span>
                        <div className="info-icon">
                          <Tooltip
                            title="Points awarded when the purchase quantity condition is met."
                            arrow
                          >
                            <img
                              src={SHARED_SVGS.InfoIcon as string}
                              alt="info"
                              width={16}
                              height={16}
                              style={{ display: 'block' }}
                            />
                          </Tooltip>
                        </div>
                      </div>
                    )}
                    <ZoInputText
                      name={`points-${action.id}`}
                      title=""
                      value={action.points || ''}
                      placeholder="1"
                      onBlur={() => {}}
                      onFocus={() => {}}
                      customZoInputContainerStyle={{
                        width: '100%',
                      }}
                      textFeildStyleProps={{
                        height: '38px',
                        borderRadius: '6px',
                      }}
                      inputFieldProps={{
                        name: `points-${action.id}`,
                        value: action.points || '',
                        onChange: (e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          updateAction(action.id, 'points', value);
                        },
                        type: 'text',
                        inputMode: 'numeric',
                        placeholder: '1',
                        style: {
                          padding: '8px',
                          fontSize: '14px',
                          lineHeight: '20px',
                          borderRadius: '6px',
                        },
                      }}
                    />
                  </div>

                  {/* Quantity Multiplier - Point-based only */}
                  <div className="scheme-action-field scheme-action-multiplier">
                    {index === 0 && (
                      <div className="scheme-action-field-header">
                        <GetString
                          text="Quantity Multiplier"
                          fontSize="12px"
                          fontColor="#262626"
                          style={{ lineHeight: '16px' }}
                        />
                        <div className="info-icon">
                          <Tooltip
                            title="When enabled, points are awarded for every multiple of the purchase quantity, not just once."
                            arrow
                          >
                            <img
                              src={SHARED_SVGS.InfoIcon as string}
                              alt="info"
                              width={16}
                              height={16}
                              style={{ display: 'block' }}
                            />
                          </Tooltip>
                        </div>
                      </div>
                    )}
                    <div className="scheme-action-toggle-container">
                      <ZoSwitch
                        checked={action.quantityMultiplier || false}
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
                </>
              ) : (
                <>
                  {/* Evaluation Rule - Value-based only */}
                  <div className="scheme-action-field scheme-action-field-flexible">
                    {index === 0 && (
                      <div className="scheme-action-field-header">
                        <GetString
                          text="Evaluation Rule"
                          fontSize="12px"
                          fontColor="#262626"
                          style={{ lineHeight: '16px' }}
                        />
                        <span className="required-asterisk">*</span>
                        <div className="info-icon">
                          <Tooltip
                            title="Determines which value is evaluated when applying this rule."
                            arrow
                          >
                            <img
                              src={SHARED_SVGS.InfoIcon as string}
                              alt="info"
                              width={16}
                              height={16}
                              style={{ display: 'block' }}
                            />
                          </Tooltip>
                        </div>
                      </div>
                    )}
                    <ZoSelect
                      options={evaluationRuleOptions}
                      value={action.evaluationRule || ''}
                      onSelectValue={(val) =>
                        updateAction(action.id, 'evaluationRule', val)
                      }
                      placeholder="Select"
                      renderValue={(selected) => {
                        const opt = evaluationRuleOptions.find(
                          (o) =>
                            o.value === selected ||
                            convertCamelCaseToRegularCase(o.value) === selected
                        );
                        const displayText = opt ? opt.label : selected || '';
                        return (
                          <span
                            style={{
                              color: '#000',
                              fontSize: '16px',
                            }}
                          >
                            {displayText}
                          </span>
                        );
                      }}
                      customZoContainerStyle={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                      customInputStyle={{
                        height: '38px',
                        minHeight: '38px',
                        maxHeight: '38px',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                      }}
                      selectInputStyle={{
                        height: '38px',
                        minHeight: '38px',
                        maxHeight: '38px',
                        padding: '8px 10px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  {/* Reward Amount - Value-based only */}
                  <div className="scheme-action-field scheme-action-field-fixed">
                    {index === 0 && (
                      <div className="scheme-action-field-header">
                        <GetString
                          text="Amount"
                          fontSize="12px"
                          fontColor="#262626"
                          style={{ lineHeight: '16px' }}
                        />
                        <div className="info-icon">
                          <Tooltip
                            title="The value used to evaluate or apply this rule, based on the selected evaluation rule."
                            arrow
                          >
                            <img
                              src={SHARED_SVGS.InfoIcon as string}
                              alt="info"
                              width={16}
                              height={16}
                              style={{ display: 'block' }}
                            />
                          </Tooltip>
                        </div>
                      </div>
                    )}
                    <div
                      className={
                        action.evaluationRule === 'INVOICE_LINE_ITEM_TOTAL'
                          ? 'scheme-action-amount-disabled'
                          : ''
                      }
                      style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '100%',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '9px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '2px',
                          pointerEvents: 'none',
                          zIndex: 2,
                        }}
                      >
                        <img
                          src={SHARED_SVGS.Rupee as string}
                          alt="rupee"
                          width={16}
                          height={16}
                          style={{ display: 'block' }}
                        />
                        <div
                          style={{
                            width: '1px',
                            height: '16px',
                            backgroundColor: '#d9d9d9',
                            borderRadius: '4px',
                            marginLeft: '4px',
                          }}
                        />
                      </div>
                      <ZoInputText
                        name={`rewardAmount-${action.id}`}
                        title=""
                        value={action.rewardAmount || ''}
                        placeholder=""
                        onBlur={() => {}}
                        onFocus={() => {}}
                        customZoInputContainerStyle={{
                          width: '100%',
                        }}
                        textFeildStyleProps={{
                          height: '38px',
                          borderRadius: '6px',
                        }}
                        inputFieldProps={{
                          name: `rewardAmount-${action.id}`,
                          value: action.rewardAmount || '',
                          onChange: (e) => {
                            // Format as currency
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            const formatted = value
                              ? Number(value).toLocaleString('en-IN')
                              : '';
                            updateAction(action.id, 'rewardAmount', formatted);
                          },
                          type: 'text',
                          placeholder: '',
                          disabled:
                            action.evaluationRule === 'INVOICE_LINE_ITEM_TOTAL',
                          style: {
                            padding: '8px',
                            paddingLeft: '36px',
                            fontSize: '14px',
                            lineHeight: '20px',
                            borderRadius: '6px',
                            // backgroundColor:
                            //   action.evaluationRule ===
                            //   'INVOICE_LINE_ITEM_TOTAL'
                            //     ? '#f0f0f0'
                            //     : 'white',
                          },
                        }}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Delete button */}
              <div className="scheme-action-delete">
                <div
                  className="scheme-action-delete-icon"
                  onClick={() => deleteAction(action.id)}
                >
                  {/* <img
                    src={SHARED_SVGS.CloseIconNew as string}
                    alt="delete"
                    width={16}
                    height={16}
                    style={{
                      display: 'block',
                      cursor: 'pointer',
                    }}
                  /> */}
                  <CustomSvg
                    svg={SHARED_SVGS.CloseIconNewComp}
                    height={16}
                    width={16}
                    colors={{
                      fill: '#8C8C8C',
                    }}
                    style={{
                      display: 'block',
                      cursor: 'pointer',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button
        variant="text"
        startIcon={
          <img
            src={SHARED_SVGS.AddCircleBlueOutlined}
            width={20}
            height={20}
            alt=""
          />
        }
        onClick={addAction}
        sx={{
          color: '#32A7E8',
          textTransform: 'none',
          backgroundColor: 'transparent',
          border: 'none',
          fontSize: '14px',
          marginTop: '0px',
          padding: '4px',
          lineHeight: '20px',
          maxWidth: '116px',
          borderRadius: '4px',
          '& .MuiButton-startIcon': {
            marginRight: '4px',
          },
          '&:hover': {
            backgroundColor: '#EBF6FD',
            border: 'none',
          },
        }}
      >
        <span className="primary-font-semibold">Add Action</span>
      </Button>
    </div>
  );
});
