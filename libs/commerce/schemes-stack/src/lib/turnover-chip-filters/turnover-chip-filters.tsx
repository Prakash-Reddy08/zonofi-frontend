import React from 'react';
import './turnover-chip-filters.scss';

type ChipFilterType = 'pending-invoices' | 'invoices' | 'schemes' | 'customers';

interface TurnoverChipFiltersProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

export const TurnoverChipFilters: React.FC<TurnoverChipFiltersProps> = ({
  selectedFilter,
  onFilterChange,
}) => {
  const filters: { id: ChipFilterType; label: string }[] = [
    { id: 'pending-invoices', label: 'Pending Invoices' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'schemes', label: 'Schemes' },
    // { id: 'customers', label: 'Customers' },
  ];

  return (
    <div className="turnover-chip-filters">
      <div className="turnover-chip-filters-left">
        <div className="turnover-chip-filters-status-filters">
          {filters.map((filter) => (
            <div
              key={filter.id}
              className={`turnover-chip-filters-chip seller-font-size-regular primary-font-regular ${
                selectedFilter === filter.id ? 'selected' : ''
              }`}
              onClick={() => {
                if (selectedFilter === filter.id) {
                  return;
                }
                onFilterChange(filter.id);
              }}
            >
              {filter.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
