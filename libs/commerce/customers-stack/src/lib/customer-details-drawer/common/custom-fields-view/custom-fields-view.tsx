import React from 'react';
import './custom-fields-view.scss';

interface CustomFieldsViewProps {
  attributeValues: Record<string, string | string[]>;
}

export const CustomFieldsView: React.FC<CustomFieldsViewProps> = ({
  attributeValues,
}) => {
  return (
    <div className="custom-fields-view primary-font-regular">
      <div className="custom-fields-view-body">
        {Object.keys(attributeValues).length > 0 ? (
          Object.entries(attributeValues).map(([key, value]) => (
            <div className="custom-fields-view-body-item" key={key}>
              <span className="custom-fields-view-body-item-name">{key}</span>
              <span className="custom-fields-view-body-item-value">
                {Array.isArray(value) ? value.join(', ') : value}
              </span>
            </div>
          ))
        ) : (
          <span className="custom-fields-view-body-empty">
            No custom fields available
          </span>
        )}
      </div>
    </div>
  );
};
