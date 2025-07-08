import React, { useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { SalesTeamDetailsList } from '../interface';

export const useAddSalesTeamDrawer = () => {
  const [addSalesTeamDetails, setAddSalesTeamDetails] =
    useState<SalesTeamDetailsList>({
      name: '',
      mobileNo: '',
      email: '',
      EmpCode: '',
      role: '',
    });

  const updateSalesTeamDetails = (name: string, value: string) => {
    setAddSalesTeamDetails((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const teamMemberOptions = [
    {
      icon: SHARED_SVGS.AdminIcon,
      label: 'Admin',
      subValue:
        'Has complete access to all features on the platform, including the ability to create, view, update, and delete anything.',
      value: 'Admin',
    },
    {
      icon: SHARED_SVGS.MemberIcon,
      label: 'Member',
      subValue:
        'Can view all features on the platform but cannot create, update, or delete anything.',
      value: 'Member',
    },
    {
      icon: SHARED_SVGS.OrderManagerIcon,
      label: 'Order Manager',
      subValue:
        'Can create customers, manage orders, adjust quantities and prices, approve orders, and has view-only access to the rest of the platform.',
      value: 'Order Manager',
    },
    {
      icon: SHARED_SVGS.OrderOperatorIcon,
      label: 'Order Operator',
      subValue:
        'Can create customers and orders, adjust order quantities, and has view-only access to everything else.',
      value: 'Order Operator',
    },
    {
      icon: SHARED_SVGS.CatalogueManagerIcon,
      label: 'Catalogue Manager',
      subValue:
        'Can create, update, and delete price lists. Has view-only access to all other features.',
      value: 'Catalogue Manager',
    },
    {
      icon: SHARED_SVGS.FinanceManagerIcon,
      label: 'Finance Manager',
      subValue:
        'Can manage QR codes and confirm payments, with view-only access to all other features.',
      value: 'Finance Manager',
    },
    {
      icon: SHARED_SVGS.CRMUserIcon,
      label: 'CRM User',
      subValue:
        'Can create customers and has view-only access to the rest of the platform.',
      value: 'CRM User',
    },
  ];

  return {
    teamMemberOptions,
    addSalesTeamDetails,
    updateSalesTeamDetails,
  };
};
