import { colors, LinearGradientCard } from '@zonofi/shared';
import React, { useState } from 'react';
import _ from 'lodash';
import { CfaList, CfaDetailsDrawer } from '@zonofi/commerce-cfa-stack';
import { FloatingNav } from '@zonofi/commerce-design-system';

interface MockCfa {
  id: string;
  locationCode: string;
  customer: string;
  address: string;
  gst: string;
  pan: string;
  supplier: string;
  state: string;
  postalCode: string;
  color?: string;
}

const MOCK_DATA: MockCfa[] = [
  {
    id: '1',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '2',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '3',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '4',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '5',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '6',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '7',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '8',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '9',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '10',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '11',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '12',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '13',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
  {
    id: '14',
    locationCode: 'Hyd_Jhar0001',
    customer: 'Prabhkar Ace',
    address: 'Reddy, Near Malakpet, DSNR...',
    gst: '1235689721',
    pan: 'GIMPS7486A',
    supplier: 'Malakpet',
    state: 'TELANGANA',
    postalCode: '500060',
  },
];

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [editable, setEditable] = useState(false);
  const [data, setData] = useState<MockCfa[]>(
    MOCK_DATA.map((x) => {
      return { ...x, color: colors.white.color };
    })
  );

  const onOpenDrawer = (id: string) => {
    setOpen(true);
    setSelectedId(id);
    setData(
      MOCK_DATA.map((x) => {
        return {
          ...x,
          color: x.id === id ? colors.white.color : colors.manatee.color,
        };
      })
    );
  };

  const onEditPress = (id: string) => {
    setEditable(true);
    onOpenDrawer(id);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
    setData(
      MOCK_DATA.map((x) => {
        return { ...x, color: colors.white.color };
      })
    );
    setEditable(false);
  };

  return (
    <>
      <LinearGradientCard
        cardStyle={{ flex: 1, justifyContent: 'space-between' }}
      >
        <CfaList
          onOpenDrawer={onOpenDrawer}
          data={data}
          onEditPress={onEditPress}
        />
        <FloatingNav
          onPress={() => {
            onOpenDrawer('');
          }}
        />
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        locationId={selectedId}
        editable={editable}
      />
    </>
  );
};
