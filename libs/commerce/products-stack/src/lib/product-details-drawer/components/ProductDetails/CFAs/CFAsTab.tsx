import React from 'react';
import './CFAsTab.scss';
import { Products } from '@zonofi/seller-rtk-store';

interface CFA {
  id: string;
  name: string;
  contact: string;
  phone: string;
  moq: number;
  stock: number;
  color: 'blue' | 'green' | 'orange';
}

const getRandomColor = (): 'blue' | 'green' | 'orange' => {
  const colors: ('blue' | 'green' | 'orange')[] = ['blue', 'green', 'orange'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const CFAsTab: React.FC<{ data: Products }> = ({ data }) => {
  const cfas = data?.cfaSummary?.map((cfa) => ({
    id: cfa.cfaCode,
    name: cfa.supplierName,
    contact: '-',
    phone: '-',
    moq: cfa.minOrderQty || 1,
    stock: 0,
    color: getRandomColor(),
  }));

  return (
    <div className="cfas-tab">
      <div className="cfas-header">
        <h3>CFAs</h3>
        <p>Below are CFAs assigned to this product.</p>
      </div>

      <div className="cfa-list">
        <div className="cfa-list-header">
          <span className="cfa-col">CFA</span>
          <span className="moq-col">MOQ</span>
          {/* <span className="stock-col">Stock</span> */}
        </div>

        {cfas.map((cfa) => (
          <div key={cfa.id} className="cfa-item">
            <div className="cfa-info">
              <div className={`avatar ${cfa.color}`}>
                {cfa?.name?.substring(0, 2)}
              </div>
              <div className="details">
                <div className="name">{cfa.name}</div>
                <div className="contact">{cfa.phone}</div>
              </div>
            </div>
            <div className="moq">
              <div className="value">{cfa.moq}</div>
              <div className="label">MOQ</div>
            </div>
            {/* <div className="stock">
              <div className="value">{cfa.stock}</div>
              <div className="label">Stock</div>
            </div> */}
          </div>
        ))}
      </div>

      <button className="edit-button">
        <span className="edit-icon">✎</span>
        Edit CFAs
      </button>
    </div>
  );
};

export default CFAsTab;