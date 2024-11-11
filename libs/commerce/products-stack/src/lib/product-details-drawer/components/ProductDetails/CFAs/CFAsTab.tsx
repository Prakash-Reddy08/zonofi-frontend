import React from 'react';
import './CFAsTab.scss';

interface CFA {
  id: string;
  name: string;
  contact: string;
  phone: string;
  moq: number;
  stock: number;
  color: 'blue' | 'green' | 'orange';
}

const CFAsTab: React.FC = () => {
  const cfas: CFA[] = [
    {
      id: '1',
      name: 'Hyd-Malakpet-3883',
      contact: 'Aadi Mehta',
      phone: '+91 6397224372',
      moq: 10,
      stock: 500,
      color: 'blue'
    },
    {
      id: '2',
      name: 'Hyd-Hitch City-2938',
      contact: 'Danvir Khandare',
      phone: '+91 8766923430',
      moq: 12,
      stock: 274,
      color: 'green'
    },
    {
      id: '3',
      name: 'Hyd-ECIL-2938',
      contact: 'Danvir Khandare',
      phone: '+91 8766923430',
      moq: 10,
      stock: 482,
      color: 'orange'
    }
  ];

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
          <span className="stock-col">Stock</span>
        </div>

        {cfas.map((cfa) => (
          <div key={cfa.id} className="cfa-item">
            <div className="cfa-info">
              <div className={`avatar ${cfa.color}`}>
                {cfa.name.split('-')[1].substring(0, 2)}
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
            <div className="stock">
              <div className="value">{cfa.stock}</div>
              <div className="label">Stock</div>
            </div>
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