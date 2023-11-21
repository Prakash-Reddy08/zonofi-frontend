import React, { useState, useContext, useRef } from 'react';
import Icon from 'react-native-easy-icon';
import { SmartFilter, Z_SVGS } from '@zonofi/seller-design-system';
import { Text, TouchableOpacity, View, Image, StyleSheet } from 'react-native';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  ThemeContext,
} from '@zonofi/shared';
import { DropdownHeader } from './DropdownHeader';
import { SelectedPrincipal } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface SalesReportHeaderProps {
  linkedWorkSpaces?: any[];
  selectedLinkedWorkSpace: SelectedPrincipal;
  customerName?: string;
}

export const SalesReportHeader: React.FC<SalesReportHeaderProps> = ({
  linkedWorkSpaces,
  selectedLinkedWorkSpace,
  customerName,
}) => {
  const [open, setOpen] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tour1 = useRef(null);
  const loggedInUserType = useGetLoggedInUserType();

  const getListInputOptions = () => {
    if (loggedInUserType === 'distributor') {
      return  [
        ListInputItemOptions.cfa,
        ListInputItemOptions.divisions,
      ]
    } else if (loggedInUserType === 'principal') {
     return [
        ListInputItemOptions.cfa,
        ListInputItemOptions.divisions,
        ListInputItemOptions.distributors
      ]
    } else if  (loggedInUserType === 'cfa') {
      return  [
        ListInputItemOptions.divisions,
        ListInputItemOptions.distributors
      ]
    } else return []
  }

  return (
    <View style={styles.container}>
      <Text
        style={[
          {
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontSize: 20,
            color: theme.enableEdit ? theme.text.primary : theme.secondary,
          },
        ]}
      >
        {'On Time In Full (OTIF)'}
      </Text>
      <View style={styles.row}>
        {loggedInUserType === 'distributor' && (
          <DropdownHeader
            linkedWorkSpaces={linkedWorkSpaces}
            selectedLinkedWorkSpace={selectedLinkedWorkSpace}
            disableDropDown={_.isEmpty(linkedWorkSpaces)}
            customerName={customerName}
            tourRefPrincipal={tour1}
          />
        )}

        <TouchableOpacity
          style={[
            styles.filterContainer,
            {
              backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : '#fff',
              borderColor: open ? '#4481B4' : '#DFE0E0',
            },
          ]}
          onPress={() => {
            setOpen(!open);
          }}
        >
          <View style={styles.row}>
            <SmartFilter
              listInputItemOptions={getListInputOptions()}
              stringInputItemOptions={[StringInputItemOptions.skuCode]}
              open={open}
              setOpen={setOpen}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                marginLeft: 4,
              }}
            >
              Filter Reports
            </Text>
          </View>
          <Icon
            type="antdesign"
            name={open ? 'caretup' : 'caretdown'}
            size={15}
            color={theme.dropDown.arrow}
            style={styles.iconStyles}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filterContainer,
            {
              backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : '#fff',
              borderColor: '#DFE0E0',
              marginLeft: 8,
              width: 154,
            },
          ]}
          onPress={() => {}}
        >
          <Image
            source={{ uri: Z_SVGS.DownloadNew }}
            style={{
              width: 20,
              height: 20,
            }}
          />
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 14,
            }}
          >
            Download Reports
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 17,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterContainer: {
    width: 240,
    height: 35,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 6,
  },
  iconStyles: {
    height: 6,
    width: 16,
    marginTop: 3,
  },
});
