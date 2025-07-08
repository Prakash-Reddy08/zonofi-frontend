import React from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text, TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant, SortDirection } from '../../constants';

interface FilterModalInterface {
  onClose: () => void;
  open: boolean;
  route: string;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
}) => {
  const filterData = [
    {
      SortFilter: [
        {
          title: 'By Order',
          id: 'orderSavings',
          selected: true,
          multiSelect: false,
          display: { ASC: 'Low to High', DESC: 'High to Low' },
          isDefault: SortDirection.DESCENDING,
        },
        {
          title: 'By Date',
          id: 'orderDate',
          selected: false,
          multiSelect: false,
          display: { ASC: 'Oldest to Newest', DESC: 'Newest to Oldest' },
        },
      ],
    },
    {
      ListFilter: [
        {
          title: 'Import Source',
          id: 'importSource',
          multiSelect: false,
          value: [
            { id: 'manual', value: 'Manual Order', selected: false },
            { id: 'whatsapp', value: 'Whatsapp Order', selected: false },
          ],
        },
        {
          title: 'Order Tags',
          id: 'orderTags',
          multiSelect: true,
          value: [
            { id: '238', value: 'Workday', selected: false },
            { id: '239', value: 'Workday2', selected: false },
            { id: '240', value: '24 hour tag', selected: false },
          ],
        },
        {
          title: 'Order Status',
          id: 'orderStatus',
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
      ],
    },
  ];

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
