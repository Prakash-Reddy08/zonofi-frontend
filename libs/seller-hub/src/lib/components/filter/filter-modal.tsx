import React, { useMemo, useState } from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text, TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant } from '../../constants';
import { isEmpty } from 'lodash';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { CommonButton } from '../button';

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
      'Order Tags': {
        multiSelect: true,
        value: [
          { id: '238', value: 'Workday', selected: false },
          { id: '239', value: 'Workday2', selected: false },
          { id: '240', value: '24 hour tag', selected: false },
        ],
      },
    },
  };

  const { sortFilter, listFilter } = dynamicFilters;

  const hasSortFilters = useMemo(() => !isEmpty(sortFilter), [sortFilter]);

  const allFilters = useMemo(() => Object.keys(listFilter), [listFilter]);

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
        {/* Header */}
        <View>
          <View className="filter-modal__container-header">
            <TouchableOpacity>
              <Text className="filter-modal__heading-subtext font-semibold">
                Close
              </Text>
            </TouchableOpacity>
            <Text className="filter-modal__heading-text font-semibold">
              Filter
            </Text>
            <TouchableOpacity>
              <Text className="filter-modal__heading-subtext font-semibold">
                Clear All
              </Text>
            </TouchableOpacity>
          </View>

          <Divider colorVariant={DividerColorVariant.SECONDARY} />

          {/* Filter Body */}
          <View className="filter-modal__container-view">
            {/* Left Panel */}
            <View className="filter-modal-left-box">
              {hasSortFilters && (
                <TouchableOpacity
                  onPress={() => setCurrentIndex(0)}
                  className={`filter-modal-left-box sort-top-space ${
                    currentIndex === 0 ? 'selected-item-bg' : ''
                  }`}
                >
                  <Text
                    className={`filter-modal-left-box-text ${
                      currentIndex === 0 ? 'selected-item-text' : ''
                    } font-semibold`}
                  >
                    Sort
                  </Text>
                </TouchableOpacity>
              )}

              <View className="filter-modal-left-box-selected">
                <Text className="filter-modal-left-box--filter-text font-semibold">
                  FILTER
                </Text>
              </View>

              {allFilters.map((item, index) => {
                const updatedIndex = hasSortFilters ? index + 1 : index;
                const isActive = currentIndex === updatedIndex;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setCurrentIndex(updatedIndex)}
                    className={`filter-modal-left-box ${
                      isActive ? 'selected-item-bg' : ''
                    }`}
                  >
                    <Text
                      className={`filter-modal-left-box-text ${
                        isActive ? 'selected-item-text' : ''
                      } font-semibold`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Divider */}
            <View className="filter-modal-left-box-divider" />

            {/* Right Panel */}
            <View className="filter-modal-right-box">
              {hasSortFilters && currentIndex === 0 && (
                <View>
                  {Object.entries(sortFilter).map(([label, { display }]) => (
                    <View key={label} className="filter-modal__sort-group">
                      <Text className="filter-modal__sort-title font-semibold">
                        {label}
                      </Text>
                      <View className="filter-modal__sort-options">
                        {Object.entries(display).map(([key, value]) => (
                          <TouchableOpacity
                            key={key}
                            className="filter-modal__sort-option-view"
                            onPress={() => {}}
                          >
                            <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
                            <Text className="filter-modal__sort-option-text font-semibold">
                              {value}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {currentIndex > 0 && (
                <View>
                  {(() => {
                    const key =
                      allFilters[currentIndex - (hasSortFilters ? 1 : 0)];
                    const data = listFilter?.[key];

                    return (
                      <View className="filter-modal__list-group">
                        <Text className="filter-modal__list-title font-semibold">
                          {key}
                        </Text>
                        <View className="filter-modal__list-options">
                          {data.value.map((item: any) => (
                            <TouchableOpacity
                              key={item}
                              className="filter-modal__sort-option-view"
                              onPress={() => {}}
                            >
                              {data.multiSelect ? (
                                <CheckBoxOutlineBlankIcon className="filter-radio-unchecked" />
                              ) : (
                                <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
                              )}
                              <Text className="filter-modal__list-option-text font-semibold">
                                {item?.value}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                    );
                  })()}
                </View>
              )}
            </View>
          </View>
        </View>
        <View className="apply-button-view">
          <CommonButton
            text="Apply Filter"
            onPress={() => {}}
            spinnerStyle="apply-button-view-spinner"
            loading={false}
            spinnerColor={'white'}
          />
        </View>
      </Box>
    </SwipeableDrawer>
  );
};
