import { getHierarchyItems } from '@zonofi/seller-rtk-store';
import React, { useContext, useEffect, useState } from 'react';
import { Workspace } from '@zonofi/seller-rtk-store';
import { View, Text } from 'react-native';
import { SelectDropDown } from './selectDropDown';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  FirmDetailsConstants,
  timeZoneOptions,
  currencyOptions,
} from './constants';
import { ThemeContext } from '@zonofi/shared';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import _ from 'lodash';

interface otherDetails {
  timeZone: string;
  currency: string;
}

export interface Effects {
  showCurrency?: boolean;
  showTimeZone?: boolean;
  showHierarchy?: boolean;
  showRoutesHierarchy?: boolean;
}

export interface TimeZoneAndHierarchyDetailsProps {
  workspaceData: Workspace;
  setHierarchy_: React.Dispatch<
    React.SetStateAction<{
      communicationHierarchy: string;
      routeHierarchy: string;
    }>
  >;
  details: otherDetails;
  setDetails: React.Dispatch<React.SetStateAction<otherDetails>>;
  setEffects: React.Dispatch<React.SetStateAction<Effects>>;
  setShowState: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  screenWidth: number;
}

export const TimeZoneAndHierarchyDetails: React.FC<
  TimeZoneAndHierarchyDetailsProps
> = ({
  workspaceData,
  setHierarchy_,
  details,
  setDetails,
  setEffects,
  setShowState,
  setIsSaveActive,
  screenWidth,
}) => {
  const hierarchyList = getHierarchyItems();
  const hierachyData = hierarchyList.map((item) => item.name);
  const [showCurrency, setShowCurrency] = useState(false);
  const [showTimeZone, setShowTimeZone] = useState(false);
  const [showHierarchy, setShowHierarchy] = useState(false);
  const [showRoutesHierarchy, setShowRoutesHierarchy] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();

  const [hierarchy, setHierarchy] = useState({
    hierarchyName: '',
    routesHierarchyName: '',
  });

  const getHierarchyNameById = (type) => {
    const selectId =
      type === 'communication'
        ? workspaceData?.businessDetails?.communicationHierarchy
        : workspaceData?.businessDetails?.routeHierarchy;
    const items = hierarchyList.filter((item) => item.id === selectId);
    return items[0]?.name;
  };

  const getHierarchyIdByName = (type) => {
    const selectName =
      type === 'communication'
        ? hierarchy.hierarchyName
        : hierarchy.routesHierarchyName;
    const items = hierarchyList.filter((item) => item.name === selectName);
    return items[0]?.id;
  };

  useEffect(() => {
    setHierarchy_({
      communicationHierarchy: getHierarchyIdByName('communication'),
      routeHierarchy: getHierarchyIdByName('routes'),
    });
  }, [hierarchy]);

  return (
    <>
      <View
        style={{
          width: '100%',
          height: 1,
          backgroundColor: theme.enableEdit
            ? 'rgb(41, 41, 51)'
            : theme.filter.divider,
        }}
      />
      <View>
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            marginTop: 10,
            marginBottom: 28,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {FirmDetailsConstants.OTHER_DETAILS}
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? theme.input.label : '#808285',
            marginVertical: 20,
            marginBottom: 28,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {FirmDetailsConstants.CURRENCY_TIME}
        </Text>
        <View style={styles.container2}>
          <SelectDropDown
            data={currencyOptions}
            title="Currency"
            showDropdown={showCurrency}
            setShowDropdown={setShowCurrency}
            containerStyles={styles.selectContainerStyle}
            dropDownContainerStyles={styles.dropDownContainerStyles}
            selectedValue={details.currency}
            changeSelected={(v) => {
              setIsSaveActive(true);
              setDetails({ ...details, currency: v });
            }}
            disabled={true}
            textStyles={{ color: '#BFC0C2' }}
            labelStyles={{ color: '#BFC0C2' }}
            onOpen={() => {
              setShowState(false);
              setShowHierarchy(false);
              setShowTimeZone(false);
            }}
          />
          <SelectDropDown
            data={timeZoneOptions}
            title="Time Zone"
            showDropdown={showTimeZone}
            setShowDropdown={setShowTimeZone}
            containerStyles={[
              styles.selectContainerStyle,
              { marginTop: screenWidth <= 1010 ? 10 : undefined },
            ]}
            dropDownContainerStyles={styles.dropDownContainerStyles}
            selectedValue={details.timeZone}
            changeSelected={(v) => {
              setIsSaveActive(true);
              setDetails({ ...details, timeZone: v });
            }}
            onOpen={() => {
              setEffects({
                showCurrency: false,
                showHierarchy: false,
                showRoutesHierarchy: false,
              });
              setShowCurrency(false);
              setShowHierarchy(false);
              setShowRoutesHierarchy(false);
              setShowState(false);
            }}
          />
        </View>
      </View>
      <View>
        {connectedPOD?.pod === 'zono-india' && (
          <>
            <Text
              style={{
                fontSize: 16,
                marginVertical: 20,
                color: theme.enableEdit ? theme.input.label : '#808285',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {FirmDetailsConstants.HIERARCHY}
            </Text>
            <View style={styles.container2}>
              <SelectDropDown
                data={hierachyData}
                title="Communication Hierarchy"
                showDropdown={showHierarchy && !_.isEmpty(hierachyData)}
                setShowDropdown={setShowHierarchy}
                containerStyles={styles.selectContainerStyle}
                dropDownContainerStyles={styles.dropDownContainerStyles}
                selectedValue={hierarchy.hierarchyName}
                changeSelected={(v) => {
                  setIsSaveActive(true);
                  setHierarchy({ ...hierarchy, hierarchyName: v });
                }}
                onOpen={() => {
                  setShowCurrency(false);
                  setShowState(false);
                  setShowTimeZone(false);
                }}
              />
              <SelectDropDown
                data={hierachyData}
                containerStyles={styles.selectContainerStyle}
                dropDownContainerStyles={styles.dropDownContainerStyles}
                title="Routes Hierarchy"
                showDropdown={showRoutesHierarchy && !_.isEmpty(hierachyData)}
                setShowDropdown={setShowRoutesHierarchy}
                selectedValue={hierarchy.routesHierarchyName}
                changeSelected={(v) => {
                  setIsSaveActive(true);
                  setHierarchy({ ...hierarchy, hierarchyName: v });
                }}
                onOpen={() => {
                  setShowCurrency(false);
                  setShowState(false);
                  setShowTimeZone(false);
                }}
              />
            </View>
          </>
        )}
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  dropDownContainerStyles: {
    width: '400rem',
    borderColor: '#29346280',
    marginRight: 15,
  },
  selectContainerStyle: {
    height: 50,
    width: '400rem',
    marginRight: 15,
  },
  textInputStyle: {
    fontSize: '16rem',
  },
  container2: {
    flexDirection: 'row',
    width: '100%',
    flexWrap: 'wrap',
  },
  sectionTitle: {
    fontSize: '16rem',
    marginBottom: '10rem',
    color: '#ffffff',
  },
});
