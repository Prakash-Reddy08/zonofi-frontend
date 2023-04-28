import {
  DrawerHeader,
  SelectDropDown,
  DatePicker,
  DayPickerModal,
  DateFilterOption,
} from '@zonofi/commerce-design-system';
import { Button, colors, fontConfig, Strings } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import Icon from 'react-native-easy-icon';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SelectDropDown as DropDown } from '@zonofi/shared';
import moment from 'moment';

export interface ConfigSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedId: string;
  details: any;
  selectedTab: string;
}

export interface dropDown {
  id: string;
  mainText: string;
}

export interface configSettings {
  id: string;
  buttonVarient: string;
  settingName: dropDown;
  settingValue: dropDown;
  createDate: string;
  validTill: string;
  dropDownValues: dropDown[];
  isEdit: boolean;
}
export enum ConfigModule {
  CATALOGUE = 'Catalogue',
  PROMOTIONS = 'Promotions',
  ORDER = 'Order',
  INVOICE = 'Invoice',
  CUSTOMER = 'Customer',
  TAX = 'Tax',
}

export const ConfigSettingsDrawer: React.FC<ConfigSettingsDrawerProps> = ({
  open,
  onClose,
  selectedId,
  details,
  selectedTab,
}) => {
  const [showModuleDropDown, setShowModuleDropDown] = useState(false);
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const [createDate, setCreateDate] = useState({ selectedDate: '', id: '' });
  const [validTillDate, setValidTillDate] = useState({
    selectedDate: '',
    id: '',
  });
  const [dateType, setDateType] = useState('');
  const scrollViewRef = useRef() as any;
  const options = ['Order', 'Promotions', 'Catalogue', 'Invoice', 'Customer', 'Tax'];
  const [module, setModule] = useState(options[0]);

  useEffect(() => {
    setConfigSettingsList(generateSettings());
  }, [module]);

  const SETTINGS_NAMES = [
    { id: '1', mainText: 'Settings 1' },
    { id: '2', mainText: 'Settings 2' },
    { id: '3', mainText: 'Settings 3' },
    { id: '4', mainText: 'Settings 4' },
  ];
  const SETTINGS_VALUE = [
    { id: '1', mainText: 'Drop-down' },
    { id: '2', mainText: 'Search' },
  ];

  const DROP_DOWN_VALUES = [
    { id: '1', mainText: 'value1' },
    { id: '2', mainText: 'value2' },
    { id: '3', mainText: 'value3' },
  ];

  const getSelectedDay = (date: string) => {
    if (!_.isUndefined(date)) {
      return `${moment(date, 'DD/MM/YYYY').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const generateSettings = () => {
    const j = 5;
    let settingsList: configSettings[] = [];
    for (let i = 1; i < j; i++) {
      const count = `0${i}`;
      settingsList = [
        ...settingsList,
        {
          id: `${i}`,
          buttonVarient: `${module} Setting ${count}`,
          settingName: {
            id: SETTINGS_NAMES[0].id,
            mainText: SETTINGS_NAMES[0].mainText,
          },
          settingValue: {
            id: SETTINGS_VALUE[0].id,
            mainText: SETTINGS_VALUE[0].id,
          },
          createDate: '20/9/2022',
          validTill: '20/9/2023',
          dropDownValues: [],
          isEdit: false,
        },
      ];
    }
    return settingsList;
  };
  const [configSettingsList, setConfigSettingsList] = useState<
    configSettings[]
  >(generateSettings());

  useEffect(() => {
    const newConfigSettings = configSettingsList.map((y) =>
      y.id === createDate.id ? { ...y, createDate: createDate.selectedDate } : y
    );
    setConfigSettingsList(newConfigSettings);
  }, [createDate]);

  useEffect(() => {
    const newConfigSettings = configSettingsList.map((y) =>
      y.id === validTillDate.id
        ? { ...y, validTill: validTillDate.selectedDate }
        : y
    );
    setConfigSettingsList(newConfigSettings);
  }, [validTillDate]);

  const isCreateSettingsVisable = configSettingsList.some((x) => x.isEdit);

  const renderButton = (text: string, onPress?: () => void, posMid = false) => {
    return (
      <TouchableOpacity
        style={[styles.button2, posMid && { marginHorizontal: '2%' }]}
        onPress={onPress}
      >
        <Text style={styles.buttonText2}>{text}</Text>
        <Icon name="plus" type={'antdesign'} color="#ffffff" size={20} />
      </TouchableOpacity>
    );
  };

  const onSaveChanges = () => {
    const newConfigSettings = configSettingsList.map((y) => ({
      ...y,
      isEdit: false,
    }));
    setConfigSettingsList(newConfigSettings);
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          onClose();
        }}
        direction="right"
        style={styles.drawer}
      >
        <TouchableOpacity
          onPress={() => {
            onClose();
          }}
          style={[styles.blur, { height: Dimensions.get('screen').height }]}
        />
        <DrawerHeader
          header={Strings.MANAGE_SETTINGS}
          subHeader={!_.isEmpty(selectedId) ? details[selectedTab] ?? '' : ''}
          onClose={onClose}
        />
        <View style={styles.container}>
          <View>
            <SelectDropDown
              data={options}
              label={'Select Module'}
              title={'Module'}
              labelStyle={{ color: '#fff', paddingTop: 10 }}
              iconStyle={styles.iconStyle}
              containerStyle={[
                styles.dropDownContainerStyle,
                { marginRight: 30 },
              ]}
              showDropdown={showModuleDropDown}
              setShowDropdown={setShowModuleDropDown}
              selectedValue={module}
              changeSelected={(v) => {
                setModule(v);
                setShowModuleDropDown(false);
              }}
            />
            <View>
              <Text style={styles.moduleText}>{`Settings For ${module}`}</Text>
            </View>
          </View>
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={true}
            style={{
              maxHeight: 160 * 4.2,
              height: 'auto',
              flexDirection: 'column',
            }}
          >
            {configSettingsList?.map((x: configSettings) => {
              const onOpenSettings = () => {
                const newConfigSettings = configSettingsList.map((y) =>
                  y.id === x.id
                    ? { ...y, isEdit: true }
                    : { ...y, isEdit: false }
                );
                setConfigSettingsList(newConfigSettings);
              };
              const onSetSettingsName = (id: string) => {
                const val = SETTINGS_NAMES.filter((s) => s.id === id)[0];

                const newConfigSettings = configSettingsList.map((y) =>
                  y.id === x.id ? { ...y, settingName: val } : y
                );
                setConfigSettingsList(newConfigSettings);
              };
              const onSetSettingsValue = (id: string) => {
                const val = SETTINGS_VALUE.filter((s) => s.id === id)[0];
                const newConfigSettings = configSettingsList.map((y) =>
                  y.id === x.id ? { ...y, settingValue: val } : y
                );
                setConfigSettingsList(newConfigSettings);
              };
              const onSetDropDownValues = (id: string) => {
                const mainText = DROP_DOWN_VALUES.filter((s) => s.id === id)[0]
                  .mainText;
                const dropDownValues = configSettingsList.filter(
                  (y) => y.id === x.id
                )[0].dropDownValues;
                const isIncluded = dropDownValues.some((y) => y.id === id);
                let newConfigSettings;
                if (isIncluded) {
                  newConfigSettings = configSettingsList.map((y) =>
                    y.id === x.id
                      ? {
                          ...y,
                          dropDownValues: y.dropDownValues.filter(
                            (z) => z.id !== id
                          ),
                        }
                      : y
                  );
                } else {
                  newConfigSettings = configSettingsList.map((y) =>
                    y.id === x.id
                      ? {
                          ...y,
                          dropDownValues: [...dropDownValues, { id, mainText }],
                        }
                      : y
                  );
                }
                setConfigSettingsList(newConfigSettings);
              };
              return (
                <View>
                  {x.isEdit ? (
                    <View style={styles.settingsContainer}>
                      <Text style={styles.moduleText}>{x.buttonVarient}</Text>
                      <View style={styles.container2}>
                        <DropDown
                          title={'Settings Name'}
                          style={{ width: '48%' }}
                          optionList={SETTINGS_NAMES}
                          initialValue={[
                            {
                              id: x.settingName.id,
                              mainText: x.settingName.mainText,
                            },
                          ]}
                          onSelect={onSetSettingsName}
                        />
                        <DropDown
                          title={'Settings Value'}
                          style={{ width: '48%' }}
                          optionList={SETTINGS_VALUE}
                          initialValue={[
                            {
                              id: x.settingValue.id,
                              mainText: x.settingValue.mainText,
                            },
                          ]}
                          onSelect={onSetSettingsValue}
                        />
                      </View>
                      <View style={styles.container2}>
                        <DatePicker
                          getDateSelectedId={(dateSelectedId: string) => {
                            setDateType('createDate');
                            setOpenDatePickerModal(true);
                          }}
                          title={'Create Date'}
                          selectedId={DateFilterOption.Select_Date}
                          selectedDay={getSelectedDay(x.createDate)}
                        />
                        <DatePicker
                          getDateSelectedId={(dateSelectedId: string) => {
                            setDateType('validTill');
                            setOpenDatePickerModal(true);
                          }}
                          title={'Valid Till'}
                          selectedId={DateFilterOption.Select_Date}
                          selectedDay={getSelectedDay(x.validTill)}
                        />
                        {openDatePickerModal && (
                          <DayPickerModal
                            openDialog={openDatePickerModal}
                            closeDialog={() => setOpenDatePickerModal(false)}
                            getDate={(selectedDate) => {
                              if (dateType === 'createDate') {
                                setCreateDate({ selectedDate, id: x.id });
                              } else {
                                setValidTillDate({ selectedDate, id: x.id });
                              }
                            }}
                          />
                        )}
                      </View>
                      <View style={{ marginTop: 20 }}>
                        <Text style={styles.moduleText}>Do Settings</Text>
                        <DropDown
                          title={'Select the drop-down values'}
                          style={{ width: '100%' }}
                          optionList={DROP_DOWN_VALUES}
                          multiSelect={true}
                          onSelect={onSetDropDownValues}
                          initialValue={x.dropDownValues}
                        />
                      </View>
                    </View>
                  ) : (
                    <View>{renderButton(x.buttonVarient, onOpenSettings)}</View>
                  )}
                </View>
              );
            })}
          </ScrollView>
        </View>
        {!isCreateSettingsVisable && (
          <View style={[styles.buttonCont, { marginTop: -50 }]}>
            <Button
              variant={'plain'}
              text={'Add New Settings'}
              Icon={
                <Icon
                  name="plus"
                  type={'antdesign'}
                  color="#50C9FF"
                  size={20}
                />
              }
              onPress={() => {}}
              style={[styles.button, styles.button3]}
              textStyle={[
                styles.buttonText,
                { color: '#50C9FF', marginLeft: 6 },
              ]}
            />
          </View>
        )}
        <View style={styles.buttonCont}>
          <Button
            variant={'gradient'}
            text={'Save Changes'}
            onPress={onSaveChanges}
            style={styles.button}
            gradientColors={Object.values(colors.blueGreenLinearGradient)}
            textStyle={styles.buttonText}
          />
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: '30%',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    paddingHorizontal: '3%',
    paddingVertical: '1%',
    justifyContent: 'space-between',
    height: '75%',
  },
  buttonCont: {
    paddingHorizontal: '2%',
    paddingVertical: '1%',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'blur(5px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 18,
    borderRadius: 6,
  },
  dropDownContainerStyle: {
    width: '100%',
    marginTop: 4,
  },
  iconStyle: {
    color: colors.white.color,
  },
  moduleText: {
    color: colors.manatee.color,
    ...fontConfig.default.medium,
    fontSize: 16,
    paddingHorizontal: 3,
  },
  button2: {
    width: '100%',
    backgroundColor: colors.darkGunmetal.primary,
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingHorzontal: '1.5%',
    height: 55,
    marginTop: 10,
    paddingVertical: '1.5%',
  },
  buttonText2: {
    fontSize: 14,
    ...fontConfig.default.medium,
    color: '#FFFFFF',
    paddingLeft: 4,
  },
  button3: {
    backgroundColor: 'transperent',
    border: '1.4px dashed #50C9FF',
  },
  settingsContainer: {
    backgroundColor: colors.darkGunmetal.color,
    height: 300,
    marginTop: 10,
    width: '100%',
    borderRadius: 6,
    padding: 10,
    flexDirection: 'column',
  },
  container2: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
});

export default ConfigSettingsDrawer;
