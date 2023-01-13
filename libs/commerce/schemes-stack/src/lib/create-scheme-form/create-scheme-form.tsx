import {
  colors,
  DateTimePicker,
  FloatingLabelInput,
  fontConfig,
  IncrementDecrementInput,
  nameValidate,
  SchemeActionButtons,
  SelectDropDown,
  Strings,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

/* eslint-disable-next-line */
export interface CreateSchemeFormProps {
  selection: SchemeActionButtons;
  setSelection: (val: SchemeActionButtons) => void;
}

const DATETIME_DISPLAY_FORMAT = 'MMM D[,] YYYY[,] hh:mm:ss A';

const SCHEMES_LIST = [
  { mainText: 'BUY X GET Y', id: '1' },
  { mainText: 'Product discount', id: '2' },
];

export const CreateSchemeForm: React.FC<CreateSchemeFormProps> = ({
  selection,
  setSelection,
}) => {
  const [name, setName] = useState('');
  const [value, setValue] = useState(10);
  const getButtonText = (type: SchemeActionButtons) => {
    switch (type) {
      case SchemeActionButtons.ACTIONS:
        return Strings.ACTIONS;
      case SchemeActionButtons.CONDITIONS:
        return Strings.CONDITIONS;
      case SchemeActionButtons.RULEINFO:
        return Strings.RULE_INFO;
    }
  };

  const renderOptionButtons = (type: SchemeActionButtons) => {
    return (
      <TouchableOpacity
        style={[
          {
            backgroundColor:
              type === selection
                ? colors.mediumAquamarine.opacity20
                : colors.manatee.opacity20,
          },
          styles.button,
        ]}
        onPress={() => setSelection(type)}
      >
        <Text
          style={[
            {
              color:
                type === selection
                  ? colors.mediumAquamarine.color
                  : colors.manatee.color,
            },
            styles.buttonText,
          ]}
        >
          {getButtonText(type)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <View style={[styles.container, styles.width70]}>
        <View style={styles.width48}>
          <FloatingLabelInput
            label={Strings.ENTER_NAME}
            initialValue={name}
            validationRules={[nameValidate]}
            onChangeText={() => setName('')}
          />
        </View>
        <View style={styles.width48}>
          <SelectDropDown
            title={Strings.SELECT_CUSTOMER_GROUPS}
            optionList={SCHEMES_LIST}
            multiSelect={true}
          />
        </View>
      </View>
      <View style={[styles.container, styles.width70, { marginBottom: 3 }]}>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_START_DATE}
          />
        </View>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_END_DATE}
          />
        </View>
      </View>
      <View style={[styles.container, styles.width70]}>
        <View style={styles.width48}>
          <SelectDropDown
            title={Strings.SCHEME_TYPE}
            optionList={SCHEMES_LIST}
          />
        </View>
      </View>
      <View
        style={[styles.container, styles.width70, { paddingVertical: '2%' }]}
      >
        <View style={[styles.width48, styles.container]}>
          {renderOptionButtons(SchemeActionButtons.RULEINFO)}
          {renderOptionButtons(SchemeActionButtons.CONDITIONS)}
          {renderOptionButtons(SchemeActionButtons.ACTIONS)}
        </View>
      </View>
      {selection !== SchemeActionButtons.RULEINFO && (
        <View style={[styles.width70, styles.rowCenter]}>
          <Text style={styles.text}>
            {selection === SchemeActionButtons.CONDITIONS ? 'X QTY' : 'Y QTY'}
          </Text>
          <View style={{ width: '30%' }}>
            <IncrementDecrementInput value={value} setValue={setValue} />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  width48: { width: '48%' },
  width70: {
    width: '70%',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
    marginRight: '3%',
  },
  button: {
    paddingVertical: '2%',
    borderRadius: 4,
    width: '30%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.bold,
    fontSize: 16,
  },
});

export default CreateSchemeForm;
