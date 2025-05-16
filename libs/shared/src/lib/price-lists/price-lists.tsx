import React from 'react';
import './price-lists.scss';
import { SHARED_SVGS } from '../assets';
import moment from 'moment';

interface PriceListItem {
  title: string;
  subtitle: string;
  date: string;
  status: 'Active' | 'Expired';
}

interface PriceListProps {
  title: string;
  items: PriceListItem[];
}

export const PriceLists: React.FC<PriceListProps> = ({ title, items }) => {
  const displayItems = items?.length > 0 ? items.slice(0, 1) : [];

  return (
    <div className="price-list-container primary-font-regular">
      {/* <div className="price-list-items">
        {!items || items.length === 0 ? (
          <div>No Price Lists</div>
        ) : (
          items.map((item, index) => (
            <div key={index} className="price-list-item">
              <div className="price-list-icon">
                <img src={SHARED_SVGS.PriceList} alt="" />
              </div>
              <div className="price-list-content">
                <div className="price-list-header">
                  <h3 className="price-list-item-title">{item.title}</h3>
                  <div
                    className={`price-list-status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </div>
                </div>
                <p className="price-list-item-subtitle">
                  {item.subtitle} • {moment(item.date).format('DD/MM/YYYY')}
                </p>
              </div>
            </div>
          ))
        )}
      </div> */}
      <div className="price-list-items">
        {displayItems.length === 0 ? (
          <span className="primary-font-regular no-data-text">
            Custom product pricing applicable to this customer during order
            placement
          </span>
        ) : (
          displayItems.map((item, index) => (
            <div key={index} className="price-list-item">
              <div className="price-list-icon">
                <img src={SHARED_SVGS.PriceList} alt="" />
              </div>
              <div className="price-list-content">
                <div className="price-list-header">
                  <h3 className="price-list-item-title">{item.title}</h3>
                  <div
                    className={`price-list-status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </div>
                </div>
                <p className="price-list-item-subtitle">
                  {item.subtitle} • {moment(item.date).format('DD/MM/YYYY')}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
