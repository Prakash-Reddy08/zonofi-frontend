import {
  DrawerHeader,
  SelectDropDown,
  SelectDynamicDropDown,
} from '@zonofi/commerce-design-system';
import {
  colors,
  ErrorVariants,
  fontConfig,
  Strings,
  ThemeContext,
  Button,
  TableSkeleton,
  Modal,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useRef, useState, useContext } from 'react';
import Icon from 'react-native-easy-icon';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { v4 } from 'uuid';
import {
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from '@mui/material';
import {
  ActivityIndicator,
  Dimensions,
  // Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ConfigSettingsToggle } from '../config-settings-toggle/config-settings-toggle';
import EStyleSheet from 'react-native-extended-stylesheet';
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
  CreateConfigSettingsRequest,
  dispatch,
  showToast,
  ModalType,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import LinearGradient from 'react-native-linear-gradient';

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
  inputType: string;
  default: string;
}

export const ConfigSettingsDrawer: React.FC<ConfigSettingsDrawerProps> = ({
  open,
  onClose,
  selectedId,
  details,
  hierarchy,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [showModuleDropDown, setShowModuleDropDown] = useState(false);
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const [createDate, setCreateDate] = useState({ selectedDate: '', id: '' });
  const [validTillDate, setValidTillDate] = useState({
    selectedDate: '',
    id: '',
  });
  const [updateSettings, setUpdatedSettings] = useState<configSettings[]>([]);
  const [loading, setLoading] = useState(false);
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
  const [module, setModule] = useState(details?.title);
  const [getConfigSchema, configSchemaRes] = useLazyGetConfigSchemaQuery();
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const [createConfigSettings, createConfigSettingsRes] =
    useCreateConfigSettingsMutation();
  const [dropDownFocus, setDropDownFocus] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    if (!_.isEmpty(module)) setLoading(true);
    getConfigSchema({ module: module as ConfigModule, workspaceId });
  }, [module]);

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const toCamelCase = (str: string): string => {
    return str
      .toLowerCase()
      .split(/[^a-zA-Z0-9]+/)
      .map((word, index) =>
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join('');
  };

  useEffect(() => {
    if (hierarchy === Hierarchy.WORKSPACE) {
      setModule(details?.title);
    }
    return () => {
      setConfigSettingsList([]);
    };
  }, []);

  const convertToCamelCase = (snakeCase: string) => {
    return snakeCase
      .toLowerCase()
      .replace(/-([a-z])/g, (_, group1) => group1.toUpperCase());
  };
  const convertCamelCaseToRegularCase = (name: string) => {
    let value;
    let name__ = name;

    if (name.includes('-')) {
      name__ = convertToCamelCase(name);
    }
    if (name__.includes('_')) {
      value = name__?.replace(/^_*(.)|_+(.)/g, (s, c, d) =>
        c ? c.toUpperCase() : ' ' + d.toUpperCase()
      );
    } else {
      const name_ = name__?.replace(/([A-Z])/g, ' $1');
      value = name_.charAt(0).toUpperCase() + name_.slice(1);
    }
    return value;
  };

  const camelCase = (str: string) => {
    return str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
        return index === 0 ? word.toLowerCase() : word.toUpperCase();
      })
      .replace(/\s+/g, '');
  };

  const camelToKebab = (str: string) => {
    const val = camelCase(str);
    return val.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  };

  const getNames = (name: string) => {
    switch (name) {
      case 'MFA_workspace':
        return 'Enable forMyWorkspace';
      case 'MFA_customers':
        return 'Enforce forCustomers';
      default:
        return name;
    }
  };

  const getDescription = (name: string, description: string) => {
    switch (name) {
      case 'MFA_workspace':
        return 'Your team member will have to multi factor authentication adds an additional layer of security which rely on a user providing dual verification process through Mobile OTP and Email OTP verification.';
      case 'MFA_customers':
        return 'multi factor authentication adds an additional layer of security which rely on a user providing dual verification process through Mobile OTP and Email OTP';
      default:
        return description;
    }
  };

  const generateSettings = (obj: ConfigSetting, name: string) => {
    const nameOfSetting = convertCamelCaseToRegularCase(getNames(name));

    const settingName = { id: '1', mainText: nameOfSetting };
    let key = 0;
    const settingsValues = obj?.options?.map((x: any) => {
      key += 1;
      const val = convertCamelCaseToRegularCase(x.toString());
      const obj = { id: `${key}`, mainText: val };
      return obj;
    });
    const settingsObj: configSettings = {
      id: v4(),
      buttonVarient: getDescription(name, obj?.description) ?? '',
      name: nameOfSetting,
      settingName: settingName,
      setting: name,
      settingsNames: [settingName],
      settingsValues: settingsValues,
      settingValue: { mainText: '', id: '' },
      createDate: getSelectedDay('20-9-2022'),
      validTill: getSelectedDay('24-9-2024'),
      dropDownValues: [],
      isEdit: false,
      inputType: obj?.inputType,
      default: obj?.default ?? '',
      hierarchy: obj?.hierarchy?.length > 0 ? obj?.hierarchy[0] : '',
    };
    if (configDetailsRes?.data) {
      settingsObj.createDate = getSelectedDay(
        configDetailsRes?.data?.updatedDate
      );
      Object.keys(configDetailsRes?.data?.config)?.forEach((x: string) => {
        if (name === x) {
          const id = settingsValues?.find(
            (z) =>
              z.mainText ===
              convertCamelCaseToRegularCase(
                //@ts-ignore
                configDetailsRes?.data?.config[x].toString()
              )
          )?.id;
          settingsObj.settingValue = {
            id: id ?? name,
            mainText: convertCamelCaseToRegularCase(
              //@ts-ignore
              configDetailsRes?.data?.config[x].toString()
            ),
          };
        }
      });
    }
    return settingsObj;
  };

  useEffect(() => {
    if (createConfigSettingsRes?.isSuccess && createConfigSettingsRes?.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Settings updated successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      setUpdatedSettings([]);
      onClose();
    } else if (configSchemaRes?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error updating setting',
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
      setUpdatedSettings([]);
      onClose();
    }
  }, [createConfigSettingsRes]);

  const showCreditLimit =
    !_.isNull(configDetailsRes?.data) &&
    !_.isUndefined(
      configDetailsRes?.data?.config?.displayCreditLimitStrategy
    ) &&
    configDetailsRes?.data?.config?.displayCreditLimitStrategy !== 'None';

  useEffect(() => {
    if (configSchemaRes?.data) {
      const settingsList: configSettings[] = [];
      Object.keys(configSchemaRes?.data[0])?.map((x: string) => {
        //@ts-ignore
        const configSchema = generateSettings(configSchemaRes?.data[0][x], x);
        settingsList.push(configSchema);
        return null;
      });
      const hierarchySettingsList = settingsList.filter(
        (x) => x.hierarchy === hierarchy || hierarchy === Hierarchy.WORKSPACE
      );
      if (module === ConfigModule.CREDIT_LIMIT && !showCreditLimit) {
        const filteredList = hierarchySettingsList?.filter(
          (x) =>
            ![
              'Display Credit Limit On Approval',
              'Display Credit Limit On Checkout',
            ]?.includes(x?.name)
        );
        setConfigSettingsList(filteredList);
      } else {
        setConfigSettingsList(hierarchySettingsList);
      }

      setLoading(false);
    } else if (configSchemaRes?.isError || configDetailsRes?.isError) {
      setLoading(false);
    }
  }, [configSchemaRes?.data, configDetailsRes?.data]);

  const fetchConfigDetails = () => {
    if (open && module) {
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
  };

  useEffect(() => {
    fetchConfigDetails();
  }, [module]);

  useEffect(() => {
    const newConfigSettings = configSettingsList.map((y) =>
      y.id === createDate.id ? { ...y, createDate: createDate.selectedDate } : y
    );
    if (open) {
      setConfigSettingsList(newConfigSettings);
    }
  }, [createDate]);

  useEffect(() => {
    const newConfigSettings = configSettingsList.map((y) =>
      y.id === validTillDate.id
        ? { ...y, validTill: validTillDate.selectedDate }
        : y
    );
    if (open) {
      setConfigSettingsList(newConfigSettings);
    }
  }, [validTillDate]);

  const getBoolean = (val: string) => {
    const regexPattern = new RegExp('true');
    return regexPattern.test(val?.toLowerCase());
  };

  const onSaveChanges = () => {
    const newConfigSettings = configSettingsList.map((y) => ({
      ...y,
      isEdit: false,
    }));
    setConfigSettingsList(newConfigSettings);
    let updatedSettings: Config = {};
    let value: any;
    let hierarchy: any;
    updateSettings?.map((x) => {
      value = x.settingValue.mainText;
      if (Number(value)) {
        value = Number(value);
      } else if (['True', 'False'].includes(value)) {
        const regexPattern = new RegExp('true');
        value = regexPattern.test(value.toLowerCase());
      } else {
        if (module === ConfigModule.CATALOGUE) {
          value = toCamelCase(value)?.replace(' ', '');
        } else if (module === ConfigModule.ORDER) {
          value = camelToKebab(value);
        } else if (module === ConfigModule.CREDIT_LIMIT) {
          value = convertCamelCaseToRegularCase(value).slice(2);
        } else if (module === ConfigModule.WBA) {
          value = convertToCamelCase(value);
        }
      }
      hierarchy = x.hierarchy;
      updatedSettings = { ...updatedSettings, [x.setting]: value };
      return null;
    });
    const payload: CreateConfigSettingsRequest = {
      config: updatedSettings,
      module: module as ConfigModule,
      hierarchy: hierarchy as Hierarchy,
      workspaceId: workspaceId,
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
    createConfigSettings(payload);
  };
  const isUserAllowedToUpdateWorkspaceSettings = useGetIsUserPermitted([
    'workspace_write',
  ]);
  const isSaveActive =
    isUserAllowedToUpdateWorkspaceSettings && !_.isEmpty(updateSettings);

  const getModalContent = () => (
    <div>
      <DrawerHeader
        header={
          module === 'Mfa' ? Strings.USER_SETTINGS : Strings.MANAGE_SETTINGS
        }
        subHeader={!_.isEmpty(selectedId) ? details?.title ?? '' : ''}
        onClose={() => {
          setUpdatedSettings([]);
          onClose();
        }}
      />
      {configDetailsRes?.isLoading || loading || configSchemaRes?.isLoading ? (
        <div
          style={{
            ...styles['LoadingContainer'],
            backgroundColor: theme.drawer.background,
          }}
        >
          <ActivityIndicator
            color={'#4481B4'}
            size={'large'}
            style={{
              height: 80,
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        </div>
      ) : (
        <div
          style={{
            ...styles['container'],
            backgroundColor: theme.drawer.background,
            minWidth: 500,
          }}
        >
          <div>
            <p
              style={{
                ...styles['moduleText'],
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 18,
                paddingLeft: 15,
              }}
            >
              {' '}
              {module === 'Mfa'
                ? 'Multi Factor Authorization (MFA)'
                : `Settings For ${module}`}
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginLeft: 5,
                marginRight: 5,
                overflowY: 'scroll',
                overflowX: 'hidden',
              }}
            >
              {configSettingsList?.map((x: configSettings) => {
                const isSearchInput =
                  x.name === 'Rejected By Policy' ||
                  x.name === 'Near Expiry Days'
                    ? true
                    : false;
                const onSetSettingsValue = (
                  id: string,
                  obj: dropDown[],
                  manual: boolean,
                  value?: string
                ) => {
                  const val = obj.filter((s) => s.id === id)[0];
                  let newConfigSettings: configSettings[] = [];
                  let stateConfigSettings: configSettings[] = [];
                  if (manual) {
                    newConfigSettings = configSettingsList
                      .filter((y) => y.id === x.id)
                      .map((z) => ({
                        ...z,
                        settingValue: { id: id, mainText: value ?? '' },
                      }));
                    stateConfigSettings = configSettingsList.map((y) =>
                      y.id === x.id
                        ? {
                            ...y,
                            settingValue: { id: id, mainText: value ?? '' },
                          }
                        : y
                    );
                  } else {
                    newConfigSettings = configSettingsList
                      .filter((y) => y.id === x.id)
                      .map((z) => ({ ...z, settingValue: val }));
                    stateConfigSettings = configSettingsList.map((y) =>
                      y.id === x.id ? { ...y, settingValue: val } : y
                    );
                  }
                  setUpdatedSettings([...updateSettings, ...newConfigSettings]);
                  setConfigSettingsList(stateConfigSettings);
                };
                return x.inputType === 'radio' ? (
                  <ConfigSettingsToggle
                    heading={x.settingName.mainText}
                    description={x.buttonVarient}
                    toggleSwitch={(id) => {
                      onSetSettingsValue(id, x.settingsValues, false);
                    }}
                    selected={getBoolean(x.settingValue?.mainText)}
                  />
                ) : (
                  <div
                    style={{
                      ...styles['settingsContainer'],
                      backgroundColor: theme.enableEdit
                        ? 'trsnsparent'
                        : theme?.menu?.background,
                    }}
                  >
                    <p
                      style={{
                        ...styles['moduleText'],
                        fontFamily: theme.fontConfig.semiBold.fontFamily,
                        color: theme.text.primary,
                      }}
                    >
                      {x.buttonVarient}
                    </p>
                    <div style={styles['container2']}>
                      {isSearchInput ? (
                        <TextField
                          variant="outlined"
                          inputProps={{
                            style: { fontSize: 13 },
                            maxLength: 100,
                          }}
                          InputLabelProps={{ style: { fontSize: 13 } }}
                          InputProps={{
                            sx: { borderRadius: '10px' },
                          }}
                          label={x.settingsNames[0].mainText}
                          name={x.name}
                          id={x?.id}
                          placeholder={''}
                          required={false}
                          onChange={(e) => {
                            const val = e?.target?.value?.match(/\d+/g) || [];
                            let number = val[0] || '';
                            if (number.length >= 10) {
                              number = number.substring(0, 10);
                            }
                            onSetSettingsValue(
                              x.setting,
                              x.settingsValues,
                              true,
                              val.toString()
                            );
                          }}
                          value={x.settingValue?.mainText}
                          disabled={false}
                          style={{
                            minWidth: '98%',
                            maxWidth: '98%',
                            zIndex: 99999,
                            borderRadius: '10px',
                          }}
                          error={false}
                          helperText={null}
                        />
                      ) : (
                        <FormControl
                          style={{
                            minWidth: '98%',
                            marginLeft: 5,
                            marginRight: 5,
                            zIndex: 99999,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          }}
                          required={false}
                          error={false}
                        >
                          <InputLabel
                            id="select-label"
                            style={{
                              fontSize: 13,
                              ...((x.settingValue?.mainText &&
                                x.settingValue?.mainText?.length > 0) ||
                              dropDownFocus
                                ? {
                                    transform:
                                      'translate(14px, -6px) scale(0.75)',
                                    backgroundColor: '#fff',
                                    padding: '0 2px',
                                    zIndex: 1,
                                  }
                                : {}),
                            }}
                            shrink={
                              (x.settingValue?.mainText &&
                                x.settingValue?.mainText?.length > 0) ||
                              dropDownFocus
                                ? true
                                : false
                            }
                          >
                            {x.settingsNames?.length > 0
                              ? x.settingsNames[0].mainText
                              : ''}
                          </InputLabel>

                          <Select
                            labelId="select-label"
                            name={x?.name}
                            id={x?.name}
                            key={x?.id}
                            required={false}
                            value={x.settingValue?.mainText}
                            onOpen={() => {}}
                            onFocus={() => setDropDownFocus(true)}
                            onChange={(e) => {
                              const id =
                                x.settingsValues?.find(
                                  (z) => z?.mainText === e?.target?.value
                                )?.id ?? '';
                              onSetSettingsValue(id, x.settingsValues, false);
                            }}
                            input={
                              <OutlinedInput
                                label={
                                  x.settingsNames?.length > 0
                                    ? x.settingsNames[0].mainText
                                    : ''
                                }
                                sx={{ fontSize: 13 }}
                                placeholder={''}
                              />
                            }
                            MenuProps={{
                              PaperProps: {
                                style: {
                                  minWidth: '31.5%',
                                  maxWidth: '31.5%',
                                  fontSize: 13,
                                  height: 'auto',
                                  minHeight: 'auto',
                                  maxHeight: 378,
                                  zIndex: 9988993993445,
                                  marginBottom: 20,
                                },
                              },
                            }}
                            style={{
                              minWidth: '98%',
                              maxWidth: '98%',
                              zIndex: 99999,
                              borderRadius: '10px',
                              // maxLength: 40,
                            }}
                          >
                            {x?.settingsValues &&
                              x?.settingsValues?.map((option) => (
                                <MenuItem
                                  key={option.id}
                                  value={option.mainText}
                                >
                                  <ListItemText
                                    disableTypography
                                    primary={option.mainText}
                                    sx={{ fontSize: 13, margin: 0 }}
                                  />
                                </MenuItem>
                              ))}
                          </Select>
                          {/* {errorType === 'required' ? (
                  <FormHelperText>Required field</FormHelperText>
                ) : errorType === 'invalid' ? (
                  <FormHelperText>Invalid</FormHelperText>
                ) : errorType) ? (
                  <FormHelperText>
                    {errorType}
                  </FormHelperText>
                ) : null} */}
                        </FormControl>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={styles['buttonCont']}>
            <Button
              variant={'gradient'}
              text={'Save Changes'}
              onPress={() => {
                onSaveChanges();
              }}
              disabled={
                !isUserAllowedToUpdateWorkspaceSettings &&
                _.isEmpty(updateSettings)
              }
              gradientColors={
                isSaveActive ? ['#4481B4', '#22415A'] : ['#999', '#999']
              }
              textStyle={[
                styles['buttonText'],
                { fontFamily: theme.fontConfig.semiBold.fontFamily },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Modal
      open={true}
      onClickClose={onClose}
      type={ModalType.MUI}
      modalContent={getModalContent()}
      customModalTypeStyles={{
        height: '100%',
        top: 0,
        left: '64%',
      }}
      customModalStyle={{
        minWidth: 500,
        height: '100%',
        backgroundColor: theme.drawer.background,
        borderColor: theme.drawer.border,
        borderRadius: 0,
        paddingVertical: 0,
        paddingHorizontal: 0,
      }}
    />
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingLeft: '3%',
    paddingRight: '3%',
    paddingTop: '1%',
    paddingBottom: '1%',
    flexDirection: 'column',
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'space-between',
  },
  LoadingContainer: {
    padding: '1%',
    minWidth: 500,
    height: '94.5%',
    flexDirection: 'row',
    justfyContent: 'center',
    display: 'flex',
    alignItems: 'center',
  },
  buttonCont: {
    paddingLeft: '2%',
    paddingRight: '2%',
    paddingTop: '1%',
    paddingBottom: '1%',
    marginBottom: 15,
  },
  buttonText: {
    // ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 18,
    borderRadius: 6,
    marginBottom: 25,
  },
  dropDownContainerStyle: {
    width: '100%',
    marginTop: 4,
  },
  iconStyle: {
    color: colors.white.color,
  },
  moduleText: {
    fontSize: 14,
    height: 'auto',
  },
  button2: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '1%',
    flexDirection: 'row',
    paddingHorzontal: '1.5%',
    height: 55,
    marginTop: 10,
    paddingVertical: '1.5%',
    elevation: 4,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    borderWidth: 0.6,
    borderColor: '#00000029',
  },
  buttonText2: {
    fontSize: 14,
    paddingLeft: 4,
  },
  button3: {
    backgroundColor: 'transperent',
    // border: '1.4px dashed #50C9FF',
  },
  settingsContainer: {
    elevation: 4,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    borderWidth: 0.6,
    borderColor: '#00000029',
    height: 'auto',
    paddingBottom: 10,
    width: '100%',
    borderRadius: 6,
    paddingLeft: 10,
    display: 'flex',
    flexDirection: 'column',
  },
  container2: {
    flexDirection: 'row',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
  },
  dropDownContainerStyles: {
    width: '99%',
    borderColor: '#29346280',
    marginRight: 15,
  },
  selectContainerStyle: {
    height: 50,
    width: '400rem',
    marginRight: 15,
  },
  linearGradient: {
    paddingVertical: 18,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    height: 56,
    width: '100%',
  },
});

export default ConfigSettingsDrawer;
