import { useLazyGetAllStatesQuery } from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';

export const useAddPrincipalUser = () => {
  const categories = useMemo(
    () => [
      {
        title: 'Brands/Manufacturer',
        description:
          'You produce goods or own a brand and want to distribute them through a channel of distributors or retailers.',
      },
      {
        title: 'Distributor/Wholesaler',
        description:
          'You buy in bulk from manufacturers and supply products to retailers or smaller distributors.',
      },
      {
        title: 'Retailer',
        description:
          'You sell products directly to end customers through a physical or online store.',
      },
    ],
    []
  );

  const industries = useMemo(
    () => [
      {
        title: 'Agricultural',
        description: 'Fertilizers, Seeds, Pesticides.',
      },
      {
        title: 'FMCG',
        description: 'Diary, Food, Home Care.',
      },
      {
        title: 'Construction',
        description: 'Iron, Steel, Cement, Paints',
      },
      {
        title: 'Pipes',
        description: 'Steel, PVC, Coper, CPVC',
      },
      {
        title: 'Oil',
        description: 'Packaged Cooking Oil',
      },
      {
        title: 'Electronic',
        description: 'Consumer Electrical Goods',
      },
      {
        title: 'Scents & Fragrances',
        description: 'Perfumes',
      },
      {
        title: 'Other',
        description: 'Any Industry',
      },
    ],
    []
  );
  const [showAddressFields, setShowAddressFields] = useState(false);
  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
  const [states, setStates] = useState<{ label: string; value: string }[]>([]);
  const [gstToggle, setGstToggle] = useState(false);
  useEffect(() => {
    getStatesReq();
  }, []);

  useEffect(() => {
    if (getStatesRes?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesRes?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.name,
          });
        }
      });
      setStates(list);
    }
  }, [getStatesRes]);
  return {
    showAddressFields,
    setShowAddressFields,
    states,
    gstToggle,
    setGstToggle,
    categories,
    industries,
  };
};
