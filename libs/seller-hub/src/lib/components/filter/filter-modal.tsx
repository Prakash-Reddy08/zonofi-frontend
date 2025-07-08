import React from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant } from '../../constants';

interface FilterModalInterface {
  onClose: () => void;
  open: boolean;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
}) => {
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
        <View className="filter-modal__container-header">
          <Text className="filter-modal__container--heading-subtext font-semibold">
            {'Close'}
          </Text>
          <Text className="filter-modal__container--heading-text font-semibold">
            {'Filter'}
          </Text>
          <Text className="filter-modal__container--heading-subtext font-semibold">
            {' '}
            {'Clear'}
          </Text>
        </View>

        <Divider colorVariant={DividerColorVariant.SECONDARY} />
      </Box>
    </SwipeableDrawer>
  );
};
