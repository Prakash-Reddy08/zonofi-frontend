import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Button } from '@mui/material';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { useSchemeRules } from '../../hooks/use-scheme-rules';
import './scheme-rules-section.scss';

export const SchemeRulesSection: React.FC = () => {
  const {
    schemeRulesState,
    addRuleGroup,
    deleteRuleGroup,
    addRule,
    deleteRule,
    updateRule,
    updateGroupOperator,
    updateGroupOperatorBetweenGroups,
    handleDragEnd,
    getRuleOptions,
  } = useSchemeRules();

  return (
    <div className="scheme-rules-section">
      <div className="scheme-rules-section-header">
        <GetString
          text="Scheme Rules"
          fontSize="16px"
          fontStyle="semibold"
          style={{ lineHeight: '22px' }}
        />
        <GetString
          text="Your scheme will be applied to the following applied rules"
          fontSize="14px"
          fontColor="#8C8C8C"
          style={{ lineHeight: '20px' }}
        />
      </div>

      <div className="scheme-rules-groups">
        {schemeRulesState.ruleGroups.map((group, groupIndex) => (
          <React.Fragment key={group.id}>
            <div className="scheme-rule-group">
              <div className="scheme-rule-group-header">
                <img
                  src={SHARED_SVGS.GroupIcon}
                  alt="drag handle"
                  style={{ width: '14px', height: '14px' }}
                />
                <GetString
                  text={group.name}
                  fontSize="14px"
                  fontStyle="semibold"
                  style={{ flex: 1, lineHeight: '20px' }}
                />
                {schemeRulesState.ruleGroups.length > 1 && (
                  <SHARED_SVGS.DeleteIcon
                    color="#DD360C"
                    style={{
                      cursor: 'pointer',
                      width: '20px',
                      height: '20px',
                      marginLeft: 'auto',
                    }}
                    onClick={() => deleteRuleGroup(group.id)}
                  />
                )}
              </div>

              <div className="scheme-rule-group-content">
                <DragDropContext
                  onDragEnd={(result) => handleDragEnd(group.id, result)}
                >
                  <Droppable droppableId={`rules-${group.id}`}>
                    {(provided) => (
                      <div
                        className="scheme-rules-container"
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                      >
                        {group.rules.map((rule, ruleIndex) => (
                          <React.Fragment key={rule.id}>
                            <Draggable draggableId={rule.id} index={ruleIndex}>
                              {(provided, snapshot) => (
                                <div
                                  className={`scheme-rule-item ${
                                    snapshot.isDragging ? 'dragging' : ''
                                  }`}
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                >
                                  <div
                                    className="scheme-rule-drag-handle"
                                    {...provided.dragHandleProps}
                                  >
                                    <img
                                      src={SHARED_SVGS.GroupIcon}
                                      alt="drag handle"
                                      style={{ width: '14px', height: '14px' }}
                                    />
                                  </div>

                                  <div className="scheme-rule-fields">
                                    <ZoSelect
                                      title=""
                                      value={rule.ruleType}
                                      options={[
                                        {
                                          label: 'Categories',
                                          value: 'Categories',
                                        },
                                        {
                                          label: 'Product/SKU',
                                          value: 'Product/SKU',
                                        },
                                        {
                                          label: 'Customer Segments',
                                          value: 'Customer Segments',
                                        },
                                      ]}
                                      placeholder="Select Rule Type"
                                      onSelectValue={(selectedValue) => {
                                        updateRule(group.id, rule.id, {
                                          ruleType: selectedValue as any,
                                          selectedValue: '', // Reset selected value when rule type changes
                                        });
                                      }}
                                      customInputStyle={{
                                        width: '100%',
                                        backgroundColor: '#fff',
                                      }}
                                      required={true}
                                    />

                                    <ZoSelect
                                      title=""
                                      value={rule.selectedValue}
                                      options={getRuleOptions(
                                        rule.ruleType
                                      ).map((option) => ({
                                        label: option.label,
                                        value: option.value,
                                      }))}
                                      placeholder="Select"
                                      onSelectValue={(selectedValue) => {
                                        updateRule(group.id, rule.id, {
                                          selectedValue,
                                        });
                                      }}
                                      customInputStyle={{
                                        width: '100%',
                                        backgroundColor: '#fff',
                                      }}
                                      required={true}
                                    />
                                  </div>

                                  {group.rules.length > 1 && (
                                    <div className="scheme-rule-delete">
                                      <SHARED_SVGS.DeleteIcon
                                        color="#DD360C"
                                        style={{
                                          cursor: 'pointer',
                                          width: '20px',
                                          height: '20px',
                                        }}
                                        onClick={() =>
                                          deleteRule(group.id, rule.id)
                                        }
                                      />
                                    </div>
                                  )}
                                </div>
                              )}
                            </Draggable>

                            {ruleIndex < group.rules.length - 1 && (
                              <div className="scheme-rule-divider-container">
                                <div className="scheme-rule-divider" />
                                <div className="scheme-rule-operator">
                                  <ZoSelect
                                    title=""
                                    value={group.groupOperator}
                                    options={[
                                      { label: 'AND', value: 'AND' },
                                      { label: 'OR', value: 'OR' },
                                    ]}
                                    placeholder=""
                                    onSelectValue={(selectedValue) => {
                                      updateGroupOperator(
                                        group.id,
                                        ruleIndex,
                                        selectedValue as 'AND' | 'OR'
                                      );
                                    }}
                                    selectInputStyle={{
                                      fontSize: '12px',
                                      fontFamily: 'Segoe-UI-SemiBold',
                                      paddingRight: '0px',
                                      border: 'none',
                                    }}
                                    customInputStyle={{
                                      width: '70px',
                                      height: '36px',
                                      backgroundColor: '#CEEAF9',
                                      borderRadius: '4px',
                                      fontSize: '12px',
                                      paddingRight: '0px',
                                      border: 'none',
                                      borderColor: 'transparent',
                                    }}
                                    fontSize={12}
                                    required={true}
                                  />
                                </div>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>

                <Button
                  variant="outlined"
                  startIcon={
                    <img
                      src={SHARED_SVGS.AddCircle}
                      width={20}
                      height={20}
                      alt=""
                    />
                  }
                  onClick={() => addRule(group.id)}
                  sx={{
                    color: '#33A7E8',
                    textTransform: 'none',
                    backgroundColor: '#EBF6FD',
                    borderColor: '#33A7E8',
                    width: '135px',
                    fontSize: {
                      xs: 14,
                      sm: 14,
                      md: 14,
                      lg: 14,
                      xl: 16,
                    },
                    marginTop: '8px',
                  }}
                >
                  <span className="primary-font-semibold">Add Rule</span>
                </Button>
              </div>
            </div>

            {groupIndex < schemeRulesState.ruleGroups.length - 1 && (
              <div className="scheme-rule-group-divider-container">
                <div className="scheme-rule-group-divider" />
                <div className="scheme-rule-group-operator">
                  <ZoSelect
                    title=""
                    value={schemeRulesState.groupOperators[groupIndex] || 'OR'}
                    options={[
                      { label: 'OR', value: 'OR' },
                      { label: 'AND', value: 'AND' },
                    ]}
                    placeholder=""
                    onSelectValue={(selectedValue) => {
                      updateGroupOperatorBetweenGroups(
                        groupIndex,
                        selectedValue as 'AND' | 'OR'
                      );
                    }}
                    selectInputStyle={{
                      fontSize: '12px',
                      fontFamily: 'Segoe-UI-SemiBold',
                      paddingRight: '0px',
                      border: 'none',
                    }}
                    customInputStyle={{
                      width: '108px',
                      height: '36px',
                      backgroundColor: '#CEEAF9',
                      borderRadius: '4px',
                      fontSize: '12px',
                      paddingRight: '0px',
                      border: 'none',
                      borderColor: 'transparent',
                    }}
                    fontSize={12}
                    required={true}
                  />
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Button
        variant="outlined"
        startIcon={
          <img src={SHARED_SVGS.AddCircle} width={20} height={20} alt="" />
        }
        onClick={addRuleGroup}
        sx={{
          color: '#33A7E8',
          textTransform: 'none',
          backgroundColor: 'transparent',
          borderColor: '#33A7E8',
          width: '180px',
          fontSize: {
            xs: 14,
            sm: 14,
            md: 14,
            lg: 14,
            xl: 16,
          },
          marginTop: '16px',
        }}
      >
        <span className="primary-font-semibold">Add Rule Group</span>
      </Button>
    </div>
  );
};
