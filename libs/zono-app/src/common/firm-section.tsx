import { useEffect, useRef } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { CustomEditButton } from '../auth-stack';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { Text } from './text';
import { AnimatedTextInput } from './animated-text-input';
import { RowInputFields } from './row-input-fields';
import { InputField } from './input-field';
import {
  State,
  clearErrorMessage,
  dispatch,
  getFieldError,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted } from '../hooks';
import { Picker } from '@react-native-picker/picker';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface FirmSectionProps {
  data: any[];
  editMode: boolean;
  setEditMode: (editMode: boolean) => void;
  onSave: (updatedData: any, title?: string) => void;
  setFieldState: (state: any) => void;
  state: any;
  title: string;
  buttonTitle?: string;
  isCustomer?: boolean;
  condition?: string[];
  requireCheck?: boolean;
  isAddressSame?: boolean;
  onCheckPress?: () => void;
  nonEditableFields?: any;
  loading?: boolean;
  statesList?: State[];
  requireDropdown?: boolean;
  errors?: Record<string, any>;
  onValidateError?: (isValid: boolean, key: string) => void;
}

export const FirmSection = ({
  data,
  editMode,
  setEditMode,
  onSave,
  setFieldState,
  state,
  title,
  buttonTitle,
  isCustomer = true,
  condition = [],
  requireCheck = false,
  onCheckPress,
  isAddressSame,
  nonEditableFields,
  loading,
  statesList = [],
  requireDropdown = true,
  errors,
  onValidateError,
}: FirmSectionProps) => {
  const inputRef = useRef<AnimatedTextInputRef>();

  const handleSave = () => {
    onSave(state, title);
  };

  const fieldErrors = useAppSelector(getFieldError);
  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.onFocus();
    }
  }, [inputRef]);

  return (
    <View>
      <Text
        style={[
          { color: colors['lightTheme'].secondaryBlack },
          globalStyles.ttHovesDemiBold10,
          globalStyles.mH16,
          globalStyles.mT20,
          globalStyles.mB12,
          globalStyles.letterSpaceOneAndtwoTenth,
        ]}
      >
        {title.toUpperCase()}
      </Text>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].white },
          globalStyles.mH16,
          globalStyles.borderRd8,
          globalStyles.shadowLight,
        ]}
      >
        {requireCheck && editMode && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCheckPress}
            style={[
              globalStyles.mH16,
              globalStyles.mT20,
              globalStyles.flexRowAlCenter,
            ]}
          >
            <Icon
              type={'material-community'}
              name={
                isAddressSame ? 'checkbox-marked' : 'checkbox-blank-outline'
              }
              size={24}
              color={
                isAddressSame
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].black
              }
            />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mL16,
                globalStyles.mR10,
                {
                  color: colors['lightTheme'].secondaryTextBlack,
                },
              ]}
            >
              {Strings.SHIPPING_SAME_AS_PHYSICAL}
            </Text>
          </TouchableOpacity>
        )}
        {data?.map((option, index) => {
          if (editMode) {
            return (
              <>
                <View style={[globalStyles.p20, globalStyles.pB10]} key={index}>
                  {requireDropdown && option.label === Strings.STATE ? (
                    <View>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium10,
                          globalStyles.mL12,
                          globalStyles.mB3,
                          globalStyles.mTMinus10,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        {Strings.STATE}
                      </Text>
                      <View
                        style={[
                          globalStyles.borderWidth1,
                          globalStyles.borderRd12,
                          {
                            borderColor: colors['lightTheme'].textSecondary,
                          },
                        ]}
                      >
                        <Picker
                          enabled={!isAddressSame}
                          selectedValue={state[option.field]}
                          onValueChange={(itemValue) => {
                            setFieldState((prev: any) => ({
                              ...prev,
                              [option.field]: itemValue,
                            }));
                          }}
                          style={[
                            globalStyles.ttHovesMedium16,
                            globalStyles.height50,
                            {
                              opacity: isAddressSame ? 0.5 : 1,
                              color: colors['lightTheme'].secondaryTextBlack,
                            },
                          ]}
                          itemStyle={[
                            globalStyles.ttHovesMedium16,
                            {
                              color: colors['lightTheme'].secondaryTextBlack,
                              backgroundColor: colors['lightTheme'].white,
                            },
                          ]}
                          placeholder={Strings.STATE}
                        >
                          {statesList.map((stateItem) => (
                            <Picker.Item
                              key={stateItem.id}
                              label={stateItem.name}
                              value={stateItem.name}
                              style={[
                                globalStyles.ttHovesMedium16,
                                {
                                  color:
                                    colors['lightTheme'].secondaryTextBlack,
                                  backgroundColor: colors['lightTheme'].white,
                                },
                              ]}
                            />
                          ))}
                        </Picker>
                      </View>
                    </View>
                  ) : (
                    <AnimatedTextInput
                      ref={inputRef}
                      editable={
                        isAddressSame
                          ? false
                          : !isEmpty(nonEditableFields)
                          ? !nonEditableFields?.includes(option?.label)
                          : true
                      }
                      prefix={option?.prefix || undefined}
                      value={option?.value === 'N.A.' ? '' : option?.value}
                      label={` ${option?.label} `}
                      onChangeText={(text) => {
                        setFieldState((prev: any) => ({
                          ...prev,
                          [option?.field]: text,
                        }));
                        if (text) {
                          dispatch(clearErrorMessage(option?.field));
                        }
                      }}
                      onValidate={(isValid) => {
                        if (isValid === errors?.[option.field]) {
                          onValidateError(isValid, option.field);
                        }
                      }}
                      maxLength={option.maxLength || undefined}
                      containerStyle={[globalStyles.width100]}
                      keyboardType={
                        option.keyboardType || InputKeyboardType.TEXT
                      }
                      labelText={globalStyles.ttHovesMedium15.fontFamily}
                      bordercolor={colors['lightTheme'].textSecondary}
                      labeltextColor={colors['lightTheme'].textSecondary}
                      textFontStyle={globalStyles.ttHovesMedium16}
                      prefixTextStyle={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].textPrimary },
                      ]}
                      validationRules={option.validationRules}
                      displayError={true}
                      errorTextStyle={[
                        globalStyles.ttHovesMedium14,
                        globalStyles.textAlignLeft,
                        {
                          color: colors['lightTheme'].danger,
                          marginBottom: -5,
                        },
                      ]}
                      autofocus={true}
                    />
                  )}
                </View>
                {fieldErrors?.[option?.field]?.isShow &&
                  fieldErrors?.[option?.field]?.msg && (
                    <View style={[globalStyles.pH20]} key={`error-${index}`}>
                      <Text
                        style={[
                          { color: colors['lightTheme'].danger },
                          globalStyles.ttHovesMedium14,
                        ]}
                      >
                        {fieldErrors?.[option?.field]?.msg}
                      </Text>
                    </View>
                  )}
              </>
            );
          } else {
            if (loading) {
              return (
                <ShimmerView
                  height={ACTUAL_HEIGHT * 0.07}
                  width={ACTUAL_WIDTH * 0.84}
                  visible={false}
                  shimmerStyle={[
                    globalStyles.borderRd16,
                    globalStyles.mL16,
                    globalStyles.mV5,
                    globalStyles.mT10,
                  ]}
                />
              );
            } else {
              if (condition?.includes(option?.label)) {
                return index === 1 ? (
                  <RowInputFields
                    key={index}
                    fields={[data[index], data[index + 1]]}
                  />
                ) : null;
              } else {
                return (
                  <InputField
                    key={index}
                    icon={option.icon}
                    label={option.label}
                    value={option.value}
                    nextHasIcon={data[index + 1]?.icon != null}
                    isLastItem={index === data.length - 1}
                    isCustomer={isCustomer}
                  />
                );
              }
            }
          }
        })}
        {isUserAllowedToEditCustomer && !!buttonTitle && (
          <CustomEditButton
            text={
              editMode && !loading
                ? `${Strings.SAVE} ${buttonTitle}`
                : `${Strings.EDIT} ${buttonTitle}`
            }
            onEditPress={() => {
              setEditMode(true);
            }}
            edit={editMode}
            onSavePress={handleSave}
            loader={loading}
          />
        )}
      </View>
    </View>
  );
};
