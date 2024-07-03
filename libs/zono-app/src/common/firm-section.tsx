import { useRef } from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { AnimatedTextInput, InputField } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { CustomEditButton } from '../auth-stack';

interface FirmSectionProps {
  data: any[];
  editMode: boolean;
  setEditMode: (editMode: boolean) => void;
  onSave: (updatedData: any) => void;
  fieldError: any;
  setFieldError: (error: any) => void;
  setFieldState: (state: any) => void;
  state: any;
  title: string;
  buttonTitle: string;
}

export const FirmSection = ({
  data,
  editMode,
  setEditMode,
  onSave,
  fieldError,
  setFieldError,
  setFieldState,
  state,
  title,
  buttonTitle,
}: FirmSectionProps) => {
  const inputRef = useRef<AnimatedTextInputRef>();

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError((prev: any) => ({
      ...prev,
      [key]: { msg: msg, isShow: true },
    }));
    return false;
  };

  const handleSave = () => {
    onSave(state);
  };

  return (
    <View>
      <Text
        style={[
          { color: colors['lightTheme'].charcoal },
          globalStyles.ttHovesDemiBold10,
          globalStyles.mH16,
          globalStyles.mT20,
          globalStyles.mB12,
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
        {data.map((option, index) =>
          editMode ? (
            <>
              <View style={[globalStyles.p20, globalStyles.pB10]} key={index}>
                <AnimatedTextInput
                  ref={inputRef}
                  editable={true}
                  value={option.value}
                  label={` ${option.label} `}
                  onChangeText={(text) => {
                    setFieldState((prev: any) => ({
                      ...prev,
                      [option.field]: text,
                    }));
                    setErrorMessage(option?.field, '');
                  }}
                  maxLength={undefined}
                  containerStyle={[globalStyles.width100]}
                  keyboardType={InputKeyboardType.EMAIL}
                />
              </View>
              {fieldError[option.field]?.isShow &&
                fieldError[option.field]?.msg && (
                  <View style={[globalStyles.pH20]} key={`error-${index}`}>
                    <Text
                      style={[
                        { color: colors['lightTheme'].danger },
                        globalStyles.ttHovesMedium14,
                      ]}
                    >
                      {fieldError[option.field]?.msg}
                    </Text>
                  </View>
                )}
            </>
          ) : (
            <InputField
              key={index}
              icon={option.icon}
              label={option.label}
              value={option.value}
              nextHasIcon={data[index + 1]?.icon != null}
              isLastItem={index === data.length - 1}
              isCustomer={true}
            />
          )
        )}
        <CustomEditButton
          text={
            editMode
              ? `${Strings.SAVE} ${buttonTitle}`
              : `${Strings.EDIT} ${buttonTitle}`
          }
          onEditPress={() => {
            setEditMode(true);
          }}
          edit={editMode}
          onSavePress={handleSave}
          loader={false}
        />
      </View>
    </View>
  );
};
