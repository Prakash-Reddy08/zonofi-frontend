import React from 'react';
import './catalog-list.scss';
import { getFormattedAmount } from '@zonofi/common';
import { SVGS } from '@zonofi/zono-money-design-system';

export const CatalogList: React.FC = () => {
  const products = [
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
    {
      name: 'Sufalam - Chat Masala',
      image:
        'https://images-qa.zono.digital/?workspaceId=6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf&filename=dhaniya+powder.jpg&documentType=products&width=1024&height=1024',
      price: 400,
      promotion: [],
      tags: [],
      qtyInCart: 20,
    },
  ];
  return (
    <div className="catalog-list">
      {products?.map((i, index) => {
        return (
          <div className="catalog-list-item" key={index}>
            <div className="catalog-list-item-info-container">
              <img src={i?.image} className="catalog-list-item-img" />
              <div className="catalog-list-item-info">
                <span className=" font-primary-semibold">{i?.name}</span>
                <span>
                  {i?.tags?.map((j) => {
                    return <span>{j}</span>;
                  })}
                </span>
                <span className=" font-primary-semibold">
                  {getFormattedAmount(i?.price)}
                </span>
              </div>
            </div>
            {index === 1 ? (
              <div className="catalog-list-item-qty-selector font-primary-semibold">
                <img src={SVGS.MinusPrimaryCyan} />
                <span>10</span>
                <img src={SVGS.PlusPrimaryCyan} />
              </div>
            ) : (
              <div className="catalog-list-item-add-to-cart font-primary-semibold">
                <span>Add</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
