import React, { useContext, useMemo, useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

import {
  CustomSvg,
  NewSwitchTabs,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';

import {
  useTurnoverSchemeDetailsDrawer,
  TurnoverSchemeDetailsDrawerProduct,
} from './hooks/use-turnover-scheme-details-drawer';

import './turnover-scheme-details-drawer.scss';

export interface TurnoverSchemeDetailsDrawerProps {
  open: boolean;
  schemeId?: number | string;
  onClose: () => void;
  onClickEdit?: (id?: number | string) => void;
  onClickDelete?: (id?: number | string) => void;
}

const ProductChip: React.FC<{
  product: TurnoverSchemeDetailsDrawerProduct;
}> = ({ product }) => {
  return (
    <div className="turnover-scheme-details-drawer__product-chip">
      <div className="turnover-scheme-details-drawer__product-thumb" />
      <div className="turnover-scheme-details-drawer__product-chip-text">
        <div className="turnover-scheme-details-drawer__product-name">
          {product.name}
        </div>
        <div className="turnover-scheme-details-drawer__product-sku">
          {product.sku}
        </div>
      </div>
    </div>
  );
};

const LogicSeparator: React.FC<{ label: string }> = ({ label }) => {
  return (
    <div className="turnover-scheme-details-drawer__logic-separator">
      <div className="turnover-scheme-details-drawer__logic-line" />
      <span className="turnover-scheme-details-drawer__logic-pill">
        {label}
      </span>
      <div className="turnover-scheme-details-drawer__logic-line" />
    </div>
  );
};

export const TurnoverSchemeDetailsDrawer: React.FC<
  TurnoverSchemeDetailsDrawerProps
> = ({ open, schemeId, onClose, onClickEdit, onClickDelete }) => {
  const { theme } = useContext(ThemeContext);
  const { summary, rules, slabs } = useTurnoverSchemeDetailsDrawer();
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = useMemo(
    () => [{ tabName: 'Details' }, { tabName: 'Documents' }],
    []
  );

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
              Scheme Details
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
              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  Scheme Details
                </div>
                <div className="turnover-scheme-details-drawer__kv-grid">
                  <div className="turnover-scheme-details-drawer__kv">
                    <div className="turnover-scheme-details-drawer__kv-label">
                      Scheme Name
                    </div>
                    <div className="turnover-scheme-details-drawer__kv-value">
                      {summary.schemeName}
                    </div>
                  </div>
                  <div className="turnover-scheme-details-drawer__kv">
                    <div className="turnover-scheme-details-drawer__kv-label">
                      Scheme Code
                    </div>
                    <div className="turnover-scheme-details-drawer__kv-value">
                      {summary.schemeCode}
                    </div>
                  </div>
                </div>

                <div className="turnover-scheme-details-drawer__kv">
                  <div className="turnover-scheme-details-drawer__kv-label">
                    Description
                  </div>
                  <div className="turnover-scheme-details-drawer__kv-value">
                    {summary.description}
                  </div>
                </div>

                <div className="turnover-scheme-details-drawer__kv">
                  <div className="turnover-scheme-details-drawer__kv-label">
                    Scheme Validity
                  </div>
                  <div className="turnover-scheme-details-drawer__kv-value">
                    {summary.validityLabel}
                  </div>
                </div>
              </div>

              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  Scheme Rules
                </div>
                <div className="turnover-scheme-details-drawer__card-subtitle">
                  Your scheme will be applied to the following applied rules
                </div>

                <div className="turnover-scheme-details-drawer__rule-block">
                  <div className="turnover-scheme-details-drawer__rule-title">
                    Product/SKU ({rules.products.length})
                  </div>
                  <div className="turnover-scheme-details-drawer__product-row">
                    {rules.products.map((p) => (
                      <ProductChip key={p.id} product={p} />
                    ))}
                  </div>
                </div>

                <LogicSeparator
                  label={rules.operators.betweenProductsAndCategories}
                />

                <div className="turnover-scheme-details-drawer__rule-block">
                  <div className="turnover-scheme-details-drawer__rule-title">
                    Categories
                  </div>
                  <div className="turnover-scheme-details-drawer__chip-row">
                    {rules.categories.map((c) => (
                      <span
                        key={c}
                        className="turnover-scheme-details-drawer__chip turnover-scheme-details-drawer__chip--category"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <LogicSeparator
                  label={rules.operators.betweenCategoriesAndSegments}
                />

                <div className="turnover-scheme-details-drawer__rule-block">
                  <div className="turnover-scheme-details-drawer__rule-title">
                    Customer Segments
                  </div>
                  <div className="turnover-scheme-details-drawer__chip-row">
                    {rules.customerSegments.map((s) => (
                      <span
                        key={s}
                        className="turnover-scheme-details-drawer__chip turnover-scheme-details-drawer__chip--segment"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="turnover-scheme-details-drawer__card">
                <div className="turnover-scheme-details-drawer__card-title">
                  Slabs
                </div>
                <div className="turnover-scheme-details-drawer__card-subtitle">
                  Added slabs for the scheme
                </div>

                <div className="turnover-scheme-details-drawer__slabs">
                  {slabs.map((slab) => (
                    <div
                      key={slab.slabId}
                      className={`turnover-scheme-details-drawer__slab-card turnover-scheme-details-drawer__slab-card--${slab.slabId}`}
                    >
                      <div className="turnover-scheme-details-drawer__slab-header">
                        {slab.slabName}
                      </div>

                      <div className="turnover-scheme-details-drawer__slab-fields">
                        <div className="turnover-scheme-details-drawer__field">
                          <div className="turnover-scheme-details-drawer__field-label">
                            Amount
                          </div>
                          <div className="turnover-scheme-details-drawer__input">
                            <span className="turnover-scheme-details-drawer__rupee">
                              ₹
                            </span>
                            <span>
                              {getFormattedAmount(slab.reachAmount).replace(
                                /^₹\s?/,
                                ''
                              )}
                            </span>
                          </div>
                        </div>

                        <div className="turnover-scheme-details-drawer__field">
                          <div className="turnover-scheme-details-drawer__field-label">
                            Reward
                          </div>
                          <div className="turnover-scheme-details-drawer__input">
                            <img
                              src={SHARED_SVGS.StarIconNew}
                              className="turnover-scheme-details-drawer__reward-icon"
                              alt=""
                            />
                            <span>{slab.rewardTitle}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="turnover-scheme-details-drawer__documents" />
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
            Delete
          </Button>

          <Button
            variant="contained"
            onClick={() => onClickEdit?.(schemeId)}
            startIcon={
              // @ts-ignore - SVG components accept SVG props at runtime
              <SHARED_SVGS.EditIconNew width={18} height={18} />
            }
            className="turnover-scheme-details-drawer__edit-btn"
          >
            Edit
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

export default TurnoverSchemeDetailsDrawer;
