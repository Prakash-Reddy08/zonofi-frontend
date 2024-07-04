// @ts-nocheck
import React, { forwardRef, useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { DatePickerModalData } from '../date-picker-modal-data/date-picker-modal-data';
import { DatePickerModal as RNDatePickerModal } from 'react-native-paper-dates';
import { useDispatch } from 'react-redux';
import {
  FilterType,
  getDateFilters,
  SelectedDateFilterType,
  updateDateFilter,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Button } from '../button/button';
import { colors } from '../colors/colors';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
// import {
//   BottomSheetModal,
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
//TO-DO
// import { BlurView } from '@react-native-community/blur';
import { Strings, fontConfig,  } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface DatePickerModalProps {
  closeModal: () => void;
  currentSegment: SelectedDateFilterType;
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = forwardRef(
  ({ closeModal, currentSegment }, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const blurBackground = () => {
      return (
        <TouchableOpacity
          style={styles.absolute}
          onPress={closeModal}
          activeOpacity={1}
        >
          {/* <BlurView
            style={styles.absolute}
            blurType="dark"
            blurAmount={10}
            reducedTransparencyFallbackColor="white"
          /> */}
          <View></View>
        </TouchableOpacity>
      );
    };

    const dateFilterOptions = [
      FilterType.TODAY,
      FilterType.YESTERDAY,
      FilterType.THIS_WEEK,
      FilterType.THIS_MONTH,
      FilterType.THIS_QUARTER,
      FilterType.THIS_FINANCIAL_YEAR,
      FilterType.SELECT_DATE_RANGE,
    ];

    const [dateSelection, setDateSelection] = useState({
      startDate: new Date(),
      endDate: new Date(),
    });

    const [openDateRange, setOpenDateRange] = useState(false);

    const onDismiss = React.useCallback(() => {
      setOpenDateRange(false);
    }, [openDateRange]);

    const onConfirm = React.useCallback(
      ({ startDate, endDate }) => {
        setOpenDateRange(false);
        setDateSelection({
          startDate: startDate,
          endDate: endDate,
        });
      },
      [setOpenDateRange, setDateSelection]
    );

    const selectedDateFilter =
      useAppSelector(getDateFilters)[currentSegment].type;

    const [selectedOption, setSelectedOption] = useState(
      dateFilterOptions.findIndex((x) => x === selectedDateFilter)
    );
    const dispatch = useDispatch();
    const applyFilter = () => {
      if (dateFilterOptions[selectedOption] === FilterType.SELECT_DATE_RANGE) {
        const dates = getSelectedDates(
          FilterType.SELECT_DATE_RANGE,
          dateSelection.startDate,
          dateSelection.endDate
        );
        dispatch(
          updateDateFilter({
            segment: currentSegment,
            type: FilterType.SELECT_DATE_RANGE,
            startDate: dates.startDate,
            endDate: dates.endDate,
          })
        );
      } else {
        const dates = getSelectedDates(dateFilterOptions[selectedOption]);
        dispatch(
          updateDateFilter({
            segment: currentSegment,
            type: dateFilterOptions[selectedOption],
            startDate: dates.startDate,
            endDate: dates.endDate,
          })
        );
      }
      closeModal();
    };

    return (
      <BottomSheetModal
        ref={ref}
        // snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        activeOffsetX={activeOffsetX}
        activeOffsetY={activeOffsetY}
        style={styles.gunMetalBackgroundColor}
        handleIndicatorStyle={styles.quartzBackgroundColor}
        handleStyle={styles.gunMetalBackgroundColor}
        backdropComponent={blurBackground}
      >
        <BottomSheetView
          style={styles.bottomSheetViewContainer}
          onLayout={handleContentLayout}
        >
          <Text style={styles.header}>{Strings.DATE_RANGE}</Text>
          <View style={styles.container}>
            {dateFilterOptions.map((item, index) => {
              return (
                <DatePickerModalData
                  key={index}
                  text={item}
                  displayArrow={item === FilterType.SELECT_DATE_RANGE}
                  selected={index === selectedOption}
                  onPress={() => {
                    setSelectedOption(index);
                    if (item === FilterType.SELECT_DATE_RANGE) {
                      setOpenDateRange(true);
                    }
                  }}
                />
              );
            })}
            <Button
              variant="gradient"
              text="Apply Date Filter"
              onPress={applyFilter}
              outerStyle={{ marginHorizontal: wp(5), marginBottom: hp(2) }}
            />
            <RNDatePickerModal
              locale="en"
              mode="range"
              visible={openDateRange}
              onDismiss={onDismiss}
              startDate={dateSelection.startDate}
              endDate={dateSelection.endDate}
              onConfirm={onConfirm}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

export const getSelectedDates = (
  type: string,
  startDate?: Date,
  endDate?: Date
): { startDate: string; endDate: string } => {
  if (
    type === FilterType.SELECT_DATE_RANGE &&
    !_.isUndefined(startDate) &&
    !_.isUndefined(endDate)
  ) {
    return {
      startDate: getFormattedDate(startDate, 'date-time-start'),
      endDate: getFormattedDate(endDate, 'date-time-end'),
    };
  }

  switch (type) {
    case FilterType.TODAY:
      return {
        startDate: getFormattedDate(moment().toString(), 'date-time-start'),
        endDate: getFormattedDate(moment().toString(), 'date-time-end'),
      };
    case FilterType.YESTERDAY:
      return {
        startDate: getFormattedDate(
          moment().subtract(1, 'day').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().subtract(1, 'day').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_WEEK:
      return {
        startDate: getFormattedDate(
          moment().startOf('week').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('week').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_MONTH:
      return {
        startDate: getFormattedDate(
          moment().startOf('month').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('month').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_QUARTER:
      return {
        startDate: getFormattedDate(
          moment().startOf('quarter').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('quarter').toString(),
          'date-time-start'
        ),
      };
    case FilterType.THIS_FINANCIAL_YEAR:
      return {
        startDate: `${
          getCurrentFinancialYearDates('YYYY-MM-DD').fiscalStart
        } 00:00:00`,
        endDate: `${
          getCurrentFinancialYearDates('YYYY-MM-DD').fiscalEnd
        } 23:59:59`,
      };
    default:
      return {
        startDate: getFormattedDate(moment().toString(), 'date-time-start'),
        endDate: getFormattedDate(moment().toString(), 'date-time-end'),
      };
  }
};

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 22,
    textAlign: 'center',
    color: colors.white.color,
  },
  container: {
    justifyContent: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
