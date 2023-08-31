import { DownloadButton } from '@zonofi/commerce-masters-stack';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import {
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { CustomPopUp, ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React, { Dispatch, SetStateAction, useContext, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Text, TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';

interface Props {
  dateSelectionRange: {
    startDate: Date;
    endDate: Date;
  };
  setDateSelectionRange: Dispatch<
    SetStateAction<{
      startDate: Date;
      endDate: Date;
    }>
  >;
}

export const LedgerActionHeader: React.FC<Props> = ({
  dateSelectionRange,
  setDateSelectionRange,
}) => {
  const { theme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);

  const isBackButtonVisible = useGetLoggedInUserType() !== 'distributor';
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: isBackButtonVisible ? 'space-between' : 'flex-end',
      }}
    >
      {isBackButtonVisible && (
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            onPress={() => navigate(-1)}
            style={styles.navigationButton}
          >
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.text.primary}
              size={28}
              style={styles.backIconStyle}
            />
          </TouchableOpacity>
          <Text
            style={[
              {
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                fontSize: 24,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            {selectedCustomerDetails?.name ?? '-'}
          </Text>
        </View>
      )}
      <View
        style={{
          flexDirection: 'row',
          height: 54,
          alignItems: 'center',
          justifyContent: 'flex-end',
          marginBottom: 15,
        }}
      >
        <View>
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 10,
            }}
          >
            Date Range
          </Text>
          <TouchableOpacity
            style={{
              height: 38,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#FFFFFF',
              borderColor: '#29346280',
              borderWidth: 1,
              borderRadius: 4,
              paddingHorizontal: 10,
            }}
          >
            <CustomPopUp
              icon={
                // @ts-ignore
                <View style={{ flexDirection: 'row', gap: 15 }}>
                  {' '}
                  <View>
                    <Icon
                      type={'antdesign'}
                      name={'calendar'}
                      size={16}
                      color={theme.filter.text}
                    />
                  </View>
                  <Text
                    style={{
                      color: colors.manatee.color,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 16,
                    }}
                  >
                    {moment(dateSelectionRange?.startDate).format('Do MMM')}
                    {' to '}{' '}
                    {moment(dateSelectionRange?.endDate).format('Do MMM YY')}
                  </Text>
                  <View>
                    <Icon
                      type={'antdesign'}
                      name={open ? 'caretup' : 'caretdown'}
                      size={12}
                      color={colors.manatee.color}
                    />
                  </View>
                </View>
              }
              event="click"
              arrow={false}
              onOpen={() => setOpen(true)}
              onClose={() => setOpen(false)}
              content={
                open && (
                  <DateRangeCalendar
                    closeDialog={() => setOpen(false)}
                    startDate={dateSelectionRange?.startDate}
                    endDate={dateSelectionRange?.endDate}
                    setDateSelectionRange={setDateSelectionRange}
                    isGlobal={false}
                  />
                )
              }
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={{ justifyContent: 'center' }}>
          <DownloadButton id={0} summaryText="Ledger Summary" fromTable />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navigationButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
