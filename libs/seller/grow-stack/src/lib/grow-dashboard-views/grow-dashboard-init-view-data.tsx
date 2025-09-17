import React from 'react';
import './grow-dashboard-init-view-data.scss';
import { SHARED_SVGS } from '@zonofi/shared';

interface GrowDashboardInitViewDataProps {}
const TITLES = ['Marketing', 'Sales', 'Conversations'];
const FILTERS = ['All', 'Open', 'Assigned', 'In Progress', 'Closed'];
const EXTRA_FILTERS = [
  {
    key: 'assignTo',
    label: 'Assign To',
    leftIcon: <img src={SHARED_SVGS.UserIcon} alt="user" width={16} />,
    rightIcon: <img src={SHARED_SVGS.DownArrow} alt="down" width={16} />,
  },
  {
    key: 'tags',
    label: 'Tags',
    leftIcon: <img src={SHARED_SVGS.TagBlackIcon} alt="tag" width={16} />,
    rightIcon: <img src={SHARED_SVGS.DownArrow} alt="down" width={16} />,
  },
];

const BODY_ITEMS = [
  {
    emoji: '🆕',
    title: 'New Lead',
    description: 'Customers who enter via campaigns, referrals, or lead forms.',
  },
  {
    emoji: '🔥',
    title: 'Warm',
    description: 'Customers showing interest by engaging with messages.',
  },
  {
    emoji: '✅',
    title: 'Activated',
    description:
      'Customers who complete a specific action that is total invoices till date Equal to 1 or total orders till date Equal to 1.',
  },
  {
    emoji: '🚫',
    title: 'Irrelevant',
    description: 'Customers not related to your business.',
  },
  {
    emoji: '❄️',
    title: 'Cold',
    description: 'Unresponsive or uninterested customers move here.',
  },
];

const GrowDashboardInitViewData: React.FC<
  GrowDashboardInitViewDataProps
> = ({}) => {
  return (
    <div className="grow-dashboard-init-box">
      {/* Top Tab Heading */}
      <div className="grow-dashboard-init-header">
        <span className="grow-dashboard-init-tab">
          {TITLES.map((title) => (
            <span key={title} className="grow-dashboard-init-option">
              {title}
            </span>
          ))}
        </span>
      </div>

      <div className="grow-dashboard-init-filters_sec">
        <div className="grow-dashboard-init-filters-left">
          <div className="grow-dashboard-init-filters">
            {FILTERS.map((filter) => (
              <span key={filter} className="grow-dashboard-filter">
                {filter}
              </span>
            ))}
          </div>
          <div className="groups-filter-vertical-line"></div>
          <div className="grow-dashboard-init-extra-filters">
            {EXTRA_FILTERS.map((filter) => (
              <span key={filter.key} className="grow-dashboard-extra-filter">
                {filter.leftIcon}
                <span className="extra-filter-label">{filter.label}</span>
                {filter.rightIcon}
              </span>
            ))}
          </div>
        </div>
        <div className="grow-dashboard-init-filters-right">
          <img src={SHARED_SVGS.SearchIconNew} alt="" />
          <div className="groups-filter-vertical-line"></div>
          <div className="grow-dashboard-filters-right-actions-dropdown">
            <div className="grow-dashboard-filters-right-actions-dropdown-text">
              Actions <img src={SHARED_SVGS.DownArrowBlue} alt="" width={16} />
            </div>
          </div>
        </div>
      </div>

      <div className="grow-dashboard-init-bodySec">
        {BODY_ITEMS.map((item, index) => (
          <div key={index} className="grow-dashboard-body-item">
            <div className="grow-dashboard-body-content">
              <div className="grow-dashboard-body-title">
                <span className="left">
                  <span className="emoji">{item.emoji}</span>
                  <span className="title primary-font-semibold">
                    {item.title}
                  </span>
                  {item.title === 'Activated' && (
                    <img
                      src={SHARED_SVGS.AutomaticGroupIcon}
                      alt=""
                      width={16}
                    />
                  )}
                </span>
                <span className="right">
                  <img src={SHARED_SVGS.DotmenuIcon} alt="" width={16} /> <br />
                  <span style={{ fontSize: '14px', color: '#595959' }}>0</span>
                </span>
              </div>
              <div className="grow-dashboard-body-description">
                {item.title === 'Irrelevant' ? (
                  <img src={SHARED_SVGS.IrrelevantIcon} alt="" width={32} />
                ) : (
                  <img src={SHARED_SVGS.InfoIcon} alt="" width={22} />
                )}
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrowDashboardInitViewData;
