import React from 'react';
import './catalog-screen.scss';
import {
  CatalogHeader,
  CatalogList,
  Categories,
} from '@zonofi/zono-money-whatsapp-stack';

export const CatalogScreen: React.FC = () => {
  return (
    <div className="catalog-screen-v2">
      <CatalogHeader />
      <Categories />
      <CatalogList />
    </div>
  );
};
