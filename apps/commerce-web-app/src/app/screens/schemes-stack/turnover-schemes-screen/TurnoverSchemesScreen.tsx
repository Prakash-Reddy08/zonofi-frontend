import React, { useContext, useState } from 'react';
import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import { TurnoverChipFilters } from './components/TurnoverChipFilters';
import { PendingInvoicesList } from './components/PendingInvoicesList';
import { TurnoverSchemesList } from './components/TurnoverSchemesList';
import { TurnoverCustomersList } from './components/TurnoverCustomersList';
import './turnover-schemes-screen.scss';

type ChipFilterType = 'pending-invoices' | 'schemes' | 'customers';

export const TurnoverSchemesScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedChipFilter, setSelectedChipFilter] =
    useState<ChipFilterType>('pending-invoices');

  const renderContent = () => {
    switch (selectedChipFilter) {
      case 'pending-invoices':
        return <PendingInvoicesList />;
      case 'schemes':
        return <TurnoverSchemesList />;
      case 'customers':
        return <TurnoverCustomersList />;
      default:
        return <PendingInvoicesList />;
    }
  };

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        borderRadius: 4,
        overflow: 'hidden',
        flex: 1,
        margin: 8,
        paddingTop: 0,
        height: '100%',
      }}
    >
      <div
        style={{
          paddingTop: 8,
          paddingBottom: 8,
          paddingLeft: 16,
          paddingRight: 12,
        }}
      >
        <TurnoverChipFilters
          selectedFilter={selectedChipFilter}
          onFilterChange={setSelectedChipFilter}
        />
      </div>
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          zIndex: -1,
        }}
      >
        {renderContent()}
      </LinearGradientCard>
    </LinearGradientCard>
  );
};
