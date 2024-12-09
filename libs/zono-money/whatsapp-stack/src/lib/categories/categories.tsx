import React from 'react';
import './categories.scss';

export const Categories: React.FC = () => {
  const temp = [
    'All',
    'Masala',
    'Pharmacy',
    'Electronics',
    'Accessories',
    'Masala',
    'Pharmacy',
    'Electronics',
    'Accessories',
  ];
  return (
    <div className="categories">
      {temp?.map((i, index) => {
        return (
          <div
            className={`categories-item ${
              index === 1 ? 'categories-item-selected' : ''
            }`}
          >
            <span className=" font-primary">{i}</span>
          </div>
        );
      })}
    </div>
  );
};
