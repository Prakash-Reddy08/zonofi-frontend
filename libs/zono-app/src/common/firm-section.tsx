import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { CustomEditButton } from '../auth-stack';
import Icon from 'react-native-easy-icon';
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
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { AnimatedPicker } from './animated-picker';
import { Strings } from '../locales';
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
  errors?: Record<string, boolean>;
  onValidateError?: (isValid: boolean, key: string) => void;
}

export const FirmSection: React.FC<FirmSectionProps> = ({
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
}) => {
  const inputRef = useRef<AnimatedTextInputRef>();

  const handleSave = () => {
    onSave(state, title);
  };

  const fieldErrors = useAppSelector(getFieldError);
  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const [validationStatus, setValidationStatus] = useState<
    Record<string, boolean>
  >({});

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
          globalStyles.shadowEffect,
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
            const isFieldEditable = isAddressSame
              ? false
              : !nonEditableFields?.includes(option?.label);

            return (
              <>
                <View style={[globalStyles.p20, globalStyles.pB10]} key={index}>
                  {requireDropdown && option.label === Strings.STATE ? (
                    <AnimatedPicker
                      dataList={statesList}
                      selectedValue={state[option.field]}
                      onValueChange={(itemValue) => {
                        setFieldState((prev: any) => ({
                          ...prev,
                          [option.field]: itemValue,
                        }));
                      }}
                      editable={isAddressSame}
                      label={` ${Strings.STATE} `}
                      containerStyle={globalStyles.width100}
                      labelTextStyle={globalStyles.ttHovesMedium15.fontFamily}
                      labeltextColor={colors['lightTheme'].textSecondary}
                    />
                  ) : (
                    <AnimatedTextInput
                      ref={inputRef}
                      editable={isFieldEditable}
                      // prefix={option?.prefix || undefined}
                      value={
                        ['N.A.', 'N.A', 'N/A'].includes(option?.value)
                          ? ''
                          : option?.value
                      }
                      label={`${option?.label}`}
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
                        setValidationStatus((prev) => ({
                          ...prev,
                          [option.field]: isValid,
                        }));
                        if (isValid === errors?.[option.field]) {
                          onValidateError?.(isValid, option.field);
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
                        {
                          color: colors['lightTheme'].textPrimary,
                          marginTop: -2,
                        },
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
                      validateInput={option.validateInput}
                    />
                  )}
                </View>
                {fieldErrors?.[option?.field as FieldErrorStateKeys]?.isShow &&
                  fieldErrors?.[option?.field as FieldErrorStateKeys]?.msg && (
                    <View style={[globalStyles.pH20]} key={`error-${index}`}>
                      <Text
                        style={[
                          { color: colors['lightTheme'].danger },
                          globalStyles.ttHovesMedium14,
                        ]}
                      >
                        {
                          fieldErrors?.[option?.field as FieldErrorStateKeys]
                            ?.msg
                        }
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
                    globalStyles.mV10,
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
        {isUserAllowedToEditCustomer && !!buttonTitle && !loading && (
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
            isDisabled={Object.values(validationStatus)?.some(
              (value) => value === false
            )}
          />
        )}
      </View>
    </View>
  );
};
