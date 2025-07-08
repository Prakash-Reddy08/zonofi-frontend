import React, { useMemo, useState } from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text, TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant, SortDirection } from '../../constants';
import { isEmpty } from 'lodash';

interface FilterModalInterface {
  onClose: () => void;
  open: boolean;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const dynamicFilters = {
    sortFilter: {
      'By Date': {
        field: 'orderPlacedAt',
        display: { ASC: 'Oldest to Newest', DESC: 'Newest to Oldest' },
        isDefault: 'DESC',
        selected: 'DESC',
      },
      'By Sku Count': {
        field: 'skuCount',
        display: { ASC: 'Low to High', DESC: 'High to Low' },
        selected: false,
      },
      'By Order Amount': {
        field: 'orderedAmount',
        display: { ASC: 'Low to High', DESC: 'High to Low' },
        selected: false,
      },
      'By Order Savings': {
        field: 'orderSavings',
        display: { ASC: 'Low to High', DESC: 'High to Low' },
        selected: false,
      },
    },
    listFilter: {
      'Import Source': {
        multiSelect: false,
        value: [
          { id: 'manual', value: 'Manual Order', selected: false },
          { id: 'whatsapp', value: 'Whatsapp Order', selected: false },
        ],
      },
      'Order Tags': {
        multiSelect: true,
        value: [
          { id: '238', value: 'Workday', selected: false },
          { id: '239', value: 'Workday2', selected: false },
          { id: '240', value: '24 hour tag', selected: false },
        ],
      },
      Customers: {
        multiSelect: true,
        value: [
          {
            id: '40139249-efd0-462c-8e5d-d27004d571c6',
            value: 'ky traders',
            selected: false,
          },
          {
            id: '504cbe8c-55f3-49e7-b950-9814ce7e1c7f',
            value: 'IShowSpeeeeed',
            selected: false,
          },
          {
            id: '1024c8ab-ab80-4a78-b86a-df91b3427162',
            value: 'ZeeVee',
            selected: false,
          },
          {
            id: '80c4cb60-331e-4d5d-8c15-01c9af7edadb',
            value: 'GM agencies',
            selected: false,
          },
          {
            id: '47793405-02db-4b55-b860-5bc47d46f97d',
            value: 'Infinite',
            selected: false,
          },
          {
            id: '245f4810-222c-41c1-b530-84e92c2c2144',
            value: 'PERFECT COMPUTERS',
            selected: false,
          },
          {
            id: 'a83f7638-896c-45e8-8a48-7fc3ab5c83b5',
            value: 'JOLLY COMPUTER SERVICES',
            selected: false,
          },
          {
            id: '18b74a61-9d91-4db9-abb9-e951eb4efa75',
            value: 'MKP Trades',
            selected: false,
          },
          {
            id: '3bb15cbf-1ab6-428e-9207-6a8e2730df20',
            value: 'Ramesh',
            selected: false,
          },
        ],
      },
      'Order Status': {
        multiSelect: false,
        value: [
          { id: '', value: 'All', selected: true, isDefault: true },
          {
            id: 'SubmittedByCustomer',
            value: 'To be accepted',
            selected: false,
          },
          { id: 'Approved', value: 'To be billed', selected: false },
          { id: 'Dispatched', value: 'Dispatched', selected: false },
          { id: 'AddingItems', value: 'Draft', selected: false },
        ],
      },
      'Order Source': {
        multiSelect: false,
        value: [
          { id: 'self-service', value: 'Self Service', selected: false },
          { id: 'erp', value: 'Erp Or Upload File', selected: false },
          { id: 'campaign', value: 'Campaign', selected: false },
          { id: 'salesman', value: 'Sales', selected: false },
          { id: 'Agent', value: 'Agent', selected: false },
        ],
      },
    },
  };

  const { sortFilter, listFilter } = dynamicFilters;

  const hasSortFilters = useMemo(() => !isEmpty(sortFilter), [sortFilter]);

  const allFilters = useMemo(() => {
    const filters = [...Object.keys(listFilter)] as [];

    return filters;
  }, []);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen={true}
      PaperProps={{ className: 'filter-modal__drawer' }}
    >
      <Box className="filter-modal__container">
        {/* filter header */}
        <View className="filter-modal__container-header">
          <TouchableOpacity>
            <Text className="filter-modal__container--heading-subtext font-semibold">
              {'Close'}
            </Text>
          </TouchableOpacity>

          <Text className="filter-modal__container--heading-text font-semibold">
            {'Filter'}
          </Text>

          <TouchableOpacity>
            <Text className="filter-modal__container--heading-subtext font-semibold">
              {'Clear All'}
            </Text>
          </TouchableOpacity>
        </View>
        <Divider colorVariant={DividerColorVariant.SECONDARY} />

        <View className="filter-modal__container-view">
          {/* filter left */}
          <View className="filter-modal-left-box">
            {hasSortFilters && (
              <TouchableOpacity
                onPress={() => {
                  setCurrentIndex(0);
                }}
                className={`filter-modal-left-box sort-top-space ${
                  currentIndex === 0 && 'selcted-item-bg'
                }`}
              >
                <Text
                  className={`filter-modal-left-box-text ${
                    currentIndex === 0 && 'selcted-item-text'
                  } font-semibold`}
                >
                  {'Sort'}
                </Text>
              </TouchableOpacity>
            )}
            <View className="filter-modal-left-box-selected">
              <Text className="filter-modal-left-box--filter-text font-semibold">
                {'FILTER'}
              </Text>
            </View>
            {allFilters?.map((item, index) => {
              const updatedIndex = hasSortFilters ? index + 1 : index;

              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => {
                    setCurrentIndex(updatedIndex);
                  }}
                  className={`filter-modal-left-box ${
                    currentIndex === updatedIndex ? 'selcted-item-bg' : ''
                  }`}
                >
                  <Text
                    className={`filter-modal-left-box-text ${
                      currentIndex === updatedIndex && 'selcted-item-text'
                    } font-semibold`}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View className="filter-modal-left-box-divider" />
        </View>
      </Box>
    </SwipeableDrawer>
  );
};
