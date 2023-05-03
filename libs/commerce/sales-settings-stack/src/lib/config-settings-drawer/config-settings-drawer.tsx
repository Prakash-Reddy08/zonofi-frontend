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
import { v4 } from 'uuid';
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
import {
  ConfigSetting,
  ConfigModule,
  useLazyGetConfigSchemaQuery,
  useLazyGetConfigDetailsQuery,
  useCreateConfigSettingsMutation,
  getWorkspaceId,
  useAppSelector,
  ConfigDetailsRequest,
  Hierarchy,
  Config,
  CreateConfigSettingsRequest
} from '@zonofi/seller-rtk-store';

interface Details {
  id: string;
  title: string;
}
export interface ConfigSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedId: string;
  details: Details;
  hierarchy: string;
}

export interface dropDown {
  id: string;
  mainText: string;
}

export interface configSettings {
  id: string;
  name: string;
  buttonVarient: string;
  settingName: dropDown;
  settingsNames: dropDown[];
  settingValue: dropDown;
  settingsValues: dropDown[];
  createDate: string;
  validTill: string;
  dropDownValues: dropDown[];
  isEdit: boolean;
  hierarchy: string;
  setting: string;
}

export const ConfigSettingsDrawer: React.FC<ConfigSettingsDrawerProps> = ({
  open,
  onClose,
  selectedId,
  details,
  hierarchy,
}) => {
  const [showModuleDropDown, setShowModuleDropDown] = useState(false);
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const [createDate, setCreateDate] = useState({ selectedDate: '', id: '' });
  const [validTillDate, setValidTillDate] = useState({
    selectedDate: '',
    id: '',
  });
  const [configSettingsList, setConfigSettingsList] = useState<
    configSettings[]
  >([]);
  const [dateType, setDateType] = useState('');
  const scrollViewRef = useRef() as any;
  const options = [
    'Order',
    'Promotions',
    'Catalogue',
    'Invoice',
    'Customer',
    'Tax',
  ];
  const [module, setModule] = useState(options[0]);
  const [getConfigSchema, configSchemaRes] = useLazyGetConfigSchemaQuery();
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const [createConfigSettings, createConfigSettingsRes] = useCreateConfigSettingsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    if (open) {
      getConfigSchema({ module: module as ConfigModule });
    }
  }, [module, open]);


  const DROP_DOWN_VALUES = [
    { id: '1', mainText: 'value1' },
    { id: '2', mainText: 'value2' },
    { id: '3', mainText: 'value3' },
  ];

  const generateSettings = (obj: ConfigSetting, name: string) => {
    let nameOfSetting;
    if (name.includes('_')) {
      nameOfSetting = name.replace(/^_*(.)|_+(.)/g, (s, c, d) =>
        c ? c.toUpperCase() : ' ' + d.toUpperCase()
      );
    } else {
      const name_ = name.replace(/([A-Z])/g, ' $1');
      nameOfSetting = name_.charAt(0).toUpperCase() + name_.slice(1);
    }

    const settingName = { id: '1', mainText: nameOfSetting };
    let key = 0;
    const settingsValues = obj.options.map((x) => {
      key += 1;
      const obj = { id: `${key}`, mainText: x.toString() };
      return obj;
    });
    const j = 2;
     const settingsObj: configSettings = {
        id: v4(),
        buttonVarient: obj?.description ?? '',
        name: nameOfSetting,
        settingName: settingName,
        setting: name,
        settingsNames: [settingName],
        settingsValues: settingsValues,
        settingValue: { mainText: '', id: '' },
        createDate: '20/9/2022',
        validTill: '20/9/2023',
        dropDownValues: [],
        isEdit: false,
        hierarchy: obj?.hierarchy[0],
     };
    if (configDetailsRes?.data) {
      Object.keys(configDetailsRes?.data?.config)?.map((x: string) => {
        const settingValue: dropDown = settingsObj.settingsValues.filter(
          //@ts-ignore
          (y) => y.mainText === configDetailsRes?.data?.config[x].toString()
        )[0];
        if (settingValue) {
          settingsObj.settingValue = settingValue;
        }
        return null;
      });
    }
    return settingsObj;
  };

  useEffect(() => {
    if (configSchemaRes?.data && open) {
      const settingsList: configSettings[] = [];
      Object.keys(configSchemaRes?.data)?.map((x: string) => {
        //@ts-ignore
        const configSchema = generateSettings(configSchemaRes?.data[x], x);
        settingsList.push(configSchema);
        return null;
      });
      const hierarchySettingsList = settingsList.filter(
        (x) => x.hierarchy === hierarchy
      );
      setConfigSettingsList(hierarchySettingsList);
    }
  }, [configSchemaRes?.data, configDetailsRes?.data, open]);

  const fetchConfigDetails = () => {
    if (open) {
      const payload: ConfigDetailsRequest = {
        workspaceId: workspaceId,
        module: module as ConfigModule,
        rollback: false,
      };
      switch (hierarchy) {
        case Hierarchy.DIVISION:
          payload.divisionId = details?.id;
          break;
        case Hierarchy.CUSTOMER_GROUPS:
          payload.customerGroupId = details?.id;
          break;
        case Hierarchy.CUSTOMER:
          payload.customerId = details?.id;
          break;
        default:
          break;
      }
      getConfigDetails(payload);
    }
  }

  useEffect(() => {
    fetchConfigDetails()
  }, [open, module]);

  const getSelectedDay = (date: string) => {
    if (!_.isUndefined(date)) {
      return `${moment(date, 'DD/MM/YYYY').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  useEffect(() => {
    if(createConfigSettingsRes?.data) {
      fetchConfigDetails()
    }
  },[createConfigSettingsRes])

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
    const updatedSettings: Config = {}
    let value: any;
    configSettingsList?.map((x) => {
      value = x.settingValue.mainText
      if (Number(value)) {
        value = Number(value)
      } else if (['true','false'].includes(value)) {
        const regexPattern = new RegExp('true');
        value = regexPattern.test(value);
      }
      //@ts-ignore
      updatedSettings[x.setting] = value
      return null
    })
    const payload:CreateConfigSettingsRequest = {
      config: updatedSettings,
      module: module as ConfigModule,
      hierarchy: hierarchy as Hierarchy,
      workspaceId: workspaceId,
    }
    switch (hierarchy) {
      case Hierarchy.DIVISION:
        payload.divisionId = details?.id;
        break;
      case Hierarchy.CUSTOMER_GROUPS:
        payload.customerGroupId = details?.id;
        break;
      case Hierarchy.CUSTOMER:
        payload.customerId = details?.id;
        break;
      default:
        break;
    }
    createConfigSettings(payload)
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
          subHeader={!_.isEmpty(selectedId) ? details?.title ?? '' : ''}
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
              const onSetSettingsName = (id: string, obj: dropDown[]) => {
                const val = obj.filter((s) => s.id === id)[0];

                const newConfigSettings = configSettingsList.map((y) =>
                  y.id === x.id ? { ...y, settingName: val } : y
                );
                setConfigSettingsList(newConfigSettings);
              };
              const onSetSettingsValue = (id: string, obj: dropDown[]) => {
                const val = obj.filter((s) => s.id === id)[0];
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
                          optionList={x.settingsNames}
                          initialValue={[x.settingName]}
                          onSelect={(id) =>
                            onSetSettingsName(id, x.settingsNames)
                          }
                        />
                        <DropDown
                          title={'Settings Value'}
                          style={{ width: '48%' }}
                          optionList={x.settingsValues}
                          initialValue={[x.settingValue]}
                          onSelect={(id) =>
                            onSetSettingsValue(id, x.settingsValues)
                          }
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
                      {/* <View style={{ marginTop: 20 }}>
                        <Text style={styles.moduleText}>Do Settings</Text>
                        <DropDown
                          title={'Select the drop-down values'}
                          style={{ width: '100%' }}
                          optionList={DROP_DOWN_VALUES}
                          multiSelect={true}
                          onSelect={onSetDropDownValues}
                          initialValue={x.dropDownValues}
                        />
                      </View> */}
                    </View>
                  ) : (
                    <View>{renderButton(x.name, onOpenSettings)}</View>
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
    width: '35%',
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
    height: 200,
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
