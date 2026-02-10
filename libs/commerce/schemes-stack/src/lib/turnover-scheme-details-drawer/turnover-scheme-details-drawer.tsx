import React, { useContext, useEffect, useMemo, useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { colors } from '@zonofi/shared';

import {
  CustomSvg,
  NewSwitchTabs,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

import {
  useTurnoverSchemeDetailsDrawer,
  TurnoverSchemeDetailsDrawerRuleGroup,
  TurnoverSchemeDetailsDrawerRuleRow,
  TurnoverSchemeRuleLogic,
} from './hooks/use-turnover-scheme-details-drawer';

import './turnover-scheme-details-drawer.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetWorkspaceDocumentQuery,
} from '@zonofi/seller-rtk-store';

export interface TurnoverSchemeDetailsDrawerProps {
  open: boolean;
  schemeId?: number | string;
  onClose: () => void;
  onClickEdit?: (id?: number | string) => void;
  onClickDelete?: (id?: number | string) => void;
}

const LogicPill: React.FC<{ logic: TurnoverSchemeRuleLogic }> = ({ logic }) => {
  return (
    <span
      className={`turnover-scheme-details-drawer__logic-tag turnover-scheme-details-drawer__logic-tag--${logic.toLowerCase()}`}
    >
      <GetString text={logic} fontSize="12px" fontStyle="semibold" />
    </span>
  );
};

const ValueChip: React.FC<{
  text: string;
  variant?: 'default' | 'plus';
  ellipsis?: boolean;
}> = ({ text, variant = 'default', ellipsis = false }) => {
  const backGrounds = colors.productTagColors;
  const bgColor = backGrounds[text.length % backGrounds.length];

  return (
    <span
      className={`turnover-scheme-details-drawer__value-chip primary-font-regular turnover-scheme-details-drawer__value-chip--${variant} ${
        ellipsis ? 'turnover-scheme-details-drawer__value-chip--ellipsis' : ''
      }`}
      style={{
        backgroundColor: variant !== 'plus' ? bgColor.background : '',
      }}
      title={text}
    >
      {text}
    </span>
  );
};

const RuleRow: React.FC<{ row: TurnoverSchemeDetailsDrawerRuleRow }> = ({
  row,
}) => {
  const isProducts = row.label === 'Product/SKU';
  const isSegments = row.label === 'Customer Segments';
  const isCategories = row.label === 'Categories';

  // Show first 2 items, then +X for products, categories, and segments
  const maxVisible = 2;
  const visible = row.values.slice(0, maxVisible);
  const overflow = Math.max(0, row.values.length - maxVisible);
  const overflowItems = row.values.slice(maxVisible);

  return (
    <div className="turnover-scheme-details-drawer__rule-row">
      <div className="turnover-scheme-details-drawer__rule-label-box">
        <GetString text={row.label} fontSize="14px" fontStyle="regular" />
      </div>
      <div className="turnover-scheme-details-drawer__rule-values-box">
        {visible.map((v, idx) => (
          <ValueChip
            key={`${row.id}-${idx}`}
            text={v}
            ellipsis={isSegments || isCategories || isProducts}
          />
        ))}
        {overflow > 0 && (
          <Tooltip
            title={
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  padding: '4px 0',
                }}
              >
                {overflowItems.map((item, idx) => (
                  <GetString
                    key={`${row.id}-overflow-${idx}`}
                    text={item}
                    fontSize="12px"
                    fontStyle="regular"
                    fontColor="#FFFFFF"
                  />
                ))}
              </div>
            }
            arrow
            placement="top"
            PopperProps={{
              style: { zIndex: 9999 },
            }}
          >
            <span>
              <ValueChip text={`+${overflow}`} variant="plus" ellipsis={true} />
            </span>
          </Tooltip>
        )}
      </div>
    </div>
  );
};

const GroupCard: React.FC<{
  group: TurnoverSchemeDetailsDrawerRuleGroup;
  depth?: number;
}> = ({ group, depth = 0 }) => {
  const indent = depth * 24;
  const hasChildren = (group.subGroups?.length ?? 0) > 0;

  return (
    <div
      className="turnover-scheme-details-drawer__group-wrapper"
      style={{ marginLeft: indent }}
    >
      {depth > 0 && (
        <div className="turnover-scheme-details-drawer__connector" />
      )}
      <div className="turnover-scheme-details-drawer__group-card">
        <div className="turnover-scheme-details-drawer__group-header">
          <div className="turnover-scheme-details-drawer__group-title">
            {group.draggable && (
              <span className="turnover-scheme-details-drawer__drag-handle">
                <CustomSvg
                  svg={SHARED_SVGS.DragHandle}
                  colors={{ fill: '#667085' }}
                />
              </span>
            )}
            <GetString
              text={group.title}
              fontSize="14px"
              fontStyle="semibold"
            />
          </div>
          <LogicPill logic={group.logic} />
        </div>

        <div className="turnover-scheme-details-drawer__group-body">
          {group.rows.map((row) => (
            <RuleRow key={row.id} row={row} />
          ))}

          {hasChildren && (
            <div className="turnover-scheme-details-drawer__subgroups">
              {group.subGroups?.map((sg) => (
                <GroupCard key={sg.id} group={sg} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const TurnoverSchemeDetailsDrawer: React.FC<
  TurnoverSchemeDetailsDrawerProps
> = ({ open, schemeId, onClose, onClickEdit, onClickDelete }) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const { summary, rules, schemeType, actions, fileNames, isLoading } =
    useTurnoverSchemeDetailsDrawer({
      schemeId,
    });
  const [getPresignedUrlAPI, getPresignedUrlAPIResponse] =
    useLazyGetWorkspaceDocumentQuery();
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = useMemo(
    () => [{ tabName: 'Details' }, { tabName: 'Documents' }],
    []
  );
  useEffect(() => {
    if (fileNames && Array.isArray(fileNames) && fileNames.length > 0) {
      getPresignedUrlAPI({
        body: {
          request: [
            {
              action: 'view',
              suffix: fileNames?.[0],
              documentType: 'turnover_schemes',
              type: 'file',
            },
          ],
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [fileNames]);
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        className: 'turnover-scheme-details-drawer__paper',
      }}
    >
      <div className="turnover-scheme-details-drawer">
        <div className="turnover-scheme-details-drawer__header">
          <div className="turnover-scheme-details-drawer__header-left">
            <div className="turnover-scheme-details-drawer__title">
              <GetString
                text="Scheme Details"
                fontSize="18px"
                fontStyle="semibold"
              />
            </div>
          </div>

          <button
            type="button"
            className="turnover-scheme-details-drawer__icon-btn"
            aria-label="Close"
            onClick={onClose}
          >
            <CustomSvg
              svg={SHARED_SVGS.CloseIconNewComp}
              colors={{ fill: '#000' }}
              className="turnover-scheme-details-drawer__close-icon"
            />
          </button>
        </div>

        <div className="turnover-scheme-details-drawer__tabs">
          <NewSwitchTabs
            tabs={tabs}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tabButtonContainerStyles={{
              paddingLeft: 0,
              paddingRight: 0,
              paddingBottom: 0,
            }}
            tabTextStyle={{
              ...(theme?.fontConfig?.regular ?? {}),
            }}
            tabClassName="turnover-scheme-details-drawer__tab"
            activeTabClassName="turnover-scheme-details-drawer__tab--active"
          />
        </div>

        <div className="turnover-scheme-details-drawer__content">
          {selectedTab === 0 ? (
            <div className="turnover-scheme-details-drawer__details">
              {isLoading ? (
                <div className="turnover-scheme-details-drawer__loading">
                  <GetString
                    text="Loading scheme details..."
                    fontSize="14px"
                    fontStyle="regular"
                    fontColor="#667085"
                  />
                </div>
              ) : null}
              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  <GetString
                    text="Scheme Details"
                    fontSize="16px"
                    fontStyle="semibold"
                  />
                </div>
                <div className="turnover-scheme-details-drawer__kv-grid">
                  <div className="turnover-scheme-details-drawer__kv">
                    <div className="turnover-scheme-details-drawer__kv-label">
                      <GetString
                        text="Scheme Name"
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor="#98A2B3"
                      />
                    </div>
                    <div className="turnover-scheme-details-drawer__kv-value">
                      <GetString
                        text={summary.schemeName}
                        fontSize="14px"
                        fontStyle="regular"
                        fontColor="#101828"
                      />
                    </div>
                  </div>
                  <div className="turnover-scheme-details-drawer__kv">
                    <div className="turnover-scheme-details-drawer__kv-label">
                      <GetString
                        text="Scheme Code"
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor="#98A2B3"
                      />
                    </div>
                    <div className="turnover-scheme-details-drawer__kv-value">
                      <GetString
                        text={summary.schemeCode}
                        fontSize="14px"
                        fontStyle="regular"
                        fontColor="#101828"
                      />
                    </div>
                  </div>
                </div>

                <div className="turnover-scheme-details-drawer__kv">
                  <div className="turnover-scheme-details-drawer__kv-label">
                    <GetString
                      text="Description"
                      fontSize="12px"
                      fontStyle="regular"
                      fontColor="#98A2B3"
                    />
                  </div>
                  <div className="turnover-scheme-details-drawer__kv-value">
                    <GetString
                      text={summary.description}
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#101828"
                    />
                  </div>
                </div>

                <div className="turnover-scheme-details-drawer__kv">
                  <div className="turnover-scheme-details-drawer__kv-label">
                    <GetString
                      text="Scheme Validity"
                      fontSize="12px"
                      fontStyle="regular"
                      fontColor="#98A2B3"
                    />
                  </div>
                  <div className="turnover-scheme-details-drawer__kv-value">
                    <GetString
                      text={summary.validityLabel}
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#101828"
                    />
                  </div>
                </div>
              </div>

              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  <GetString
                    text="Scheme Rules"
                    fontSize="16px"
                    fontStyle="semibold"
                  />
                </div>
                <div className="turnover-scheme-details-drawer__scheme-rules-header">
                  <div className="turnover-scheme-details-drawer__card-subtitle">
                    <GetString
                      text="Your scheme will be applied to the following applied rules"
                      fontSize="13px"
                      fontStyle="regular"
                      fontColor="#667085"
                    />
                  </div>
                  <LogicPill logic={rules.headerLogic} />
                </div>

                <div className="turnover-scheme-details-drawer__groups-root">
                  {rules.groups.map((g) => (
                    <GroupCard key={g.id} group={g} />
                  ))}
                </div>
              </div>

              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  <GetString
                    text="Actions"
                    fontSize="16px"
                    fontStyle="semibold"
                  />
                </div>
                <div className="turnover-scheme-details-drawer__card-subtitle">
                  <GetString
                    text="Defined reward rules based on purchase quantity and invoice value."
                    fontSize="13px"
                    fontStyle="regular"
                    fontColor="#667085"
                  />
                </div>

                <div
                  className={`turnover-scheme-details-drawer__actions-table ${
                    schemeType === 'POINTS'
                      ? 'turnover-scheme-details-drawer__actions-table--points'
                      : 'turnover-scheme-details-drawer__actions-table--value'
                  }`}
                >
                  <div className="turnover-scheme-details-drawer__actions-header">
                    <div className="turnover-scheme-details-drawer__actions-cell turnover-scheme-details-drawer__actions-cell--header">
                      <GetString
                        text="Purchase Quantity"
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor="#667085"
                      />
                    </div>
                    <div className="turnover-scheme-details-drawer__actions-cell turnover-scheme-details-drawer__actions-cell--header">
                      <GetString
                        text={
                          schemeType === 'POINTS' ? 'Points' : 'Evaluation Rule'
                        }
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor="#667085"
                      />
                    </div>
                    <div className="turnover-scheme-details-drawer__actions-cell turnover-scheme-details-drawer__actions-cell--header turnover-scheme-details-drawer__actions-cell--right">
                      <GetString
                        text={
                          schemeType === 'POINTS'
                            ? 'Quantity Multiplier'
                            : 'Amount'
                        }
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor="#667085"
                      />
                    </div>
                  </div>

                  {(actions?.length ?? 0) === 0 ? (
                    <div className="turnover-scheme-details-drawer__actions-empty">
                      <GetString
                        text="No actions added"
                        fontSize="14px"
                        fontStyle="regular"
                        fontColor="#98A2B3"
                      />
                    </div>
                  ) : (
                    actions.map((action) => (
                      <div
                        key={action.id}
                        className="turnover-scheme-details-drawer__actions-row"
                      >
                        <div className="turnover-scheme-details-drawer__actions-cell">
                          <GetString
                            text={String(action.purchaseQuantity)}
                            fontSize="14px"
                            fontStyle="regular"
                            fontColor="#101828"
                          />
                        </div>
                        <div className="turnover-scheme-details-drawer__actions-cell">
                          <GetString
                            text={
                              schemeType === 'POINTS'
                                ? (action.pointsLabel ?? '-')
                                : (action.evaluationRuleLabel ?? '-')
                            }
                            fontSize="14px"
                            fontStyle="regular"
                            fontColor="#101828"
                          />
                        </div>
                        <div className="turnover-scheme-details-drawer__actions-cell turnover-scheme-details-drawer__actions-cell--right">
                          <GetString
                            text={
                              schemeType === 'POINTS'
                                ? (action.quantityMultiplierLabel ?? '-')
                                : (action.amountLabel ?? '-')
                            }
                            fontSize="14px"
                            fontStyle="regular"
                            fontColor="#101828"
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="turnover-scheme-details-drawer__documents">
              {fileNames && fileNames.length > 0 ? (
                // <div className="turnover-scheme-details-drawer__card">
                //   <div className="turnover-scheme-details-drawer__card-title">
                //     <GetString
                //       text="Documents"
                //       fontSize="16px"
                //       fontStyle="semibold"
                //     />
                //   </div>
                //   <div className="turnover-scheme-details-drawer__card-subtitle">
                //     <GetString
                //       text="Attached documents for this scheme"
                //       fontSize="13px"
                //       fontStyle="regular"
                //       fontColor="#667085"
                //     />
                //   </div>
                //   <div className="turnover-scheme-details-drawer__documents-list">
                //     {fileNames.map((fileName, index) => {
                //       // Use filename directly or use a default name
                //       const filename = fileName || `Document ${index + 1}`;
                //       // Get file extension
                //       const ext = filename.includes('.')
                //         ? filename.split('.').pop()?.toUpperCase() || 'FILE'
                //         : 'FILE';
                //       const nameWithoutExt = filename.includes('.')
                //         ? filename.substring(0, filename.lastIndexOf('.'))
                //         : filename;

                //       return (
                //         <div
                //           key={index}
                //           className="turnover-scheme-details-drawer__document-item"
                //           // onClick={() => window.open(url, '_blank')}
                //           style={{
                //             cursor: 'pointer',
                //             padding: '12px 16px',
                //             border: '1px solid #E4E7EC',
                //             borderRadius: '8px',
                //             marginBottom: '12px',
                //             display: 'flex',
                //             alignItems: 'center',
                //             justifyContent: 'space-between',
                //             transition: 'background-color 0.2s',
                //           }}
                //           onMouseEnter={(e) => {
                //             e.currentTarget.style.backgroundColor = '#F9FAFB';
                //           }}
                //           onMouseLeave={(e) => {
                //             e.currentTarget.style.backgroundColor =
                //               'transparent';
                //           }}
                //         >
                //           <div
                //             style={{
                //               display: 'flex',
                //               alignItems: 'center',
                //               gap: '12px',
                //               flex: 1,
                //             }}
                //           >
                //             <img
                //               src={SHARED_SVGS.UploadFileIcon}
                //               alt="File"
                //               style={{ width: '24px', height: '24px' }}
                //             />
                //             <div style={{ flex: 1, minWidth: 0 }}>
                //               <GetString
                //                 text={nameWithoutExt}
                //                 fontSize="14px"
                //                 fontStyle="semibold"
                //                 fontColor="#101828"
                //               />
                //               <div style={{ marginTop: '4px' }}>
                //                 <GetString
                //                   text={ext}
                //                   fontSize="12px"
                //                   fontStyle="regular"
                //                   fontColor="#98A2B3"
                //                 />
                //               </div>
                //             </div>
                //           </div>
                //           <img
                //             src={SHARED_SVGS.DownloadIcon}
                //             alt="Download"
                //             style={{
                //               width: '20px',
                //               height: '20px',
                //               cursor: 'pointer',
                //             }}
                //           />
                //         </div>
                //       );
                //     })}
                //   </div>
                // </div>
                <iframe
                  src={
                    getPresignedUrlAPIResponse?.data?.data?.[0]?.presignedUrl
                  }
                  title={getPresignedUrlAPIResponse?.data?.data?.[0]?.fileName}
                  style={{ width: '100%', height: '100%' }}
                />
              ) : (
                <div className="turnover-scheme-details-drawer__card">
                  <div className="turnover-scheme-details-drawer__card-title">
                    <GetString
                      text="Documents"
                      fontSize="16px"
                      fontStyle="semibold"
                    />
                  </div>
                  <div
                    style={{
                      padding: '40px 20px',
                      textAlign: 'center',
                      color: '#98A2B3',
                    }}
                  >
                    <GetString
                      text="No documents attached"
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#98A2B3"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="turnover-scheme-details-drawer__footer">
          <Button
            variant="outlined"
            onClick={() => onClickDelete?.(schemeId)}
            startIcon={
              // @ts-ignore - SVG components accept SVG props at runtime
              <SHARED_SVGS.DeleteIcon width={18} height={18} />
            }
            className="turnover-scheme-details-drawer__delete-btn"
          >
            <GetString
              text="Delete"
              fontSize="14px"
              fontStyle="semibold"
              fontColor="#DD360C"
            />
          </Button>

          <Button
            variant="contained"
            onClick={() => onClickEdit?.(schemeId)}
            startIcon={
              // @ts-ignore - SVG components accept SVG props at runtime
              <CustomSvg
                svg={SHARED_SVGS.EditIconNew}
                colors={{ fill: '#FFFFFF' }}
                width={18}
                height={18}
              />
            }
            className="turnover-scheme-details-drawer__edit-btn"
          >
            <GetString
              text="Edit"
              fontSize="14px"
              fontStyle="semibold"
              fontColor="#FFFFFF"
            />
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

export default TurnoverSchemeDetailsDrawer;
