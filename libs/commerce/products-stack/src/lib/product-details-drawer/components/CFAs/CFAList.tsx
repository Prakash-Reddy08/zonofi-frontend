import React from 'react';
import { CFA } from '../../types/ProductTypes';

interface CFAListProps {
  cfas: CFA[];
}

const CFAList: React.FC<CFAListProps> = ({ cfas }) => {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">Below are CFAs assigned to this product.</p>
      <div className="cfa-list">
        {cfas.map(cfa => (
          <div key={cfa.id} className="cfa-item">
            <div className={`avatar ${cfa.avatarColor}`}>
              {cfa.name.substring(0, 2)}
            </div>
            <div>
              <p className="font-medium">{cfa.name}</p>
              <p className="text-sm text-gray-500">{cfa.phone}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">{cfa.moq}</p>
              <p className="text-sm text-gray-500">MOQ</p>
            </div>
            <div className="text-right">
              <p className="font-medium">{cfa.stock}</p>
              <p className="text-sm text-gray-500">Stock</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CFAList;