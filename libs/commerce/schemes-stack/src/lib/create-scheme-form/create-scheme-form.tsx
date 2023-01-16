import {
  colors,
  DateTimePicker,
  FloatingLabelInput,
  fontConfig,
  IncrementDecrementInput,
  SchemeActionButtons,
  SchemeTypes,
  SelectDropDown,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import {
  CreateBuyXGetYRequest,
  getBuyXGetYInputs,
  getSelectedScheme,
  getSelectedTab,
  updateBuyXGetYInputs,
  updateSelectedScheme,
  updateSelectedTab,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface CreateSchemeFormProps {}

const DATETIME_DISPLAY_FORMAT = 'MMM D[,] YYYY[,] hh:mm:ss A';

const SCHEMES_LIST = [SchemeTypes.BUYXGETY, SchemeTypes.PRODUCTDISCOUNT];
const SCHEMES_LIST_DISPLAY = SCHEMES_LIST.map((item, index) => {
  return {
    mainText: _.startCase(item.split('_').join(' ')),
    id: index.toString(),
  };
});

export const CreateSchemeForm: React.FC<CreateSchemeFormProps> = () => {
  const dispatch = useDispatch();
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const initialInputValues = useAppSelector(getBuyXGetYInputs);
  const [inputFormParams, setInputFormParams] =
    useState<CreateBuyXGetYRequest>(initialInputValues);
  const [name, setName] = useState(inputFormParams?.name);

  const setStartDate = (date: string) => {
    setInputFormParams({ ...inputFormParams, startsAt: date });
  };

  const setEndDate = (date: string) => {
    setInputFormParams({ ...inputFormParams, startsAt: date });
  };

  const setXQty = (qty: number) => {
    setInputFormParams({ ...inputFormParams, qtyX: qty.toString() });
  };

  const setYQty = (qty: number) => {
    setInputFormParams({ ...inputFormParams, qtyY: qty.toString() });
  };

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

  const onSelectScheme = (id: string) => {
    dispatch(updateSelectedScheme(SCHEMES_LIST[Number(id)]));
  };

  useEffect(() => {
    dispatch(updateBuyXGetYInputs(inputFormParams));
  }, [inputFormParams]);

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
        onPress={() => dispatch(updateSelectedTab(type))}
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
            validationRules={[valueRequired]}
            onChangeText={() => setName('')}
            onValidate={(isValid, text) => {
              if (isValid) {
                setInputFormParams({ ...inputFormParams, name: text });
              }
            }}
          />
        </View>
        <View style={styles.width48}>
          <SelectDropDown
            title={Strings.SELECT_CUSTOMER_GROUPS}
            optionList={[]}
            multiSelect={true}
          />
        </View>
      </View>
      <View style={[styles.container, styles.width70, { marginBottom: 3 }]}>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_START_DATE}
            defaultTime={{ hours: 0, minutes: 0 }}
            setValue={setStartDate}
          />
        </View>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_END_DATE}
            defaultTime={{ hours: 23, minutes: 59 }}
            setValue={setEndDate}
          />
        </View>
      </View>
      <View style={[styles.container, styles.width70]}>
        <View style={styles.width48}>
          <SelectDropDown
            title={Strings.SCHEME_TYPE}
            optionList={SCHEMES_LIST_DISPLAY}
            onSelect={onSelectScheme}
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
      {selectedScheme === SchemeTypes.BUYXGETY ? (
        selection !== SchemeActionButtons.RULEINFO ? (
          selection === SchemeActionButtons.CONDITIONS ? (
            <View style={[styles.width70, styles.rowCenter]}>
              <Text style={styles.text}>{Strings.X_QTY}</Text>
              <View style={{ width: '30%' }}>
                <IncrementDecrementInput
                  value={Number(inputFormParams.qtyX)}
                  setValue={setXQty}
                />
              </View>
            </View>
          ) : (
            <View style={[styles.width70, styles.rowCenter]}>
              <Text style={styles.text}>{Strings.Y_QTY}</Text>
              <View style={{ width: '30%' }}>
                <IncrementDecrementInput
                  value={Number(inputFormParams.qtyY)}
                  setValue={setYQty}
                />
              </View>
            </View>
          )
        ) : (
          <View />
        )
      ) : selection !== SchemeActionButtons.RULEINFO ? (
        selection === SchemeActionButtons.CONDITIONS ? (
          <View style={[styles.width70, styles.rowCenter]}>
            <Text style={styles.text}>{Strings.DISCOUNT}</Text>
            <View style={{ width: '30%' }}>
              <IncrementDecrementInput
                value={Number(inputFormParams.qtyX)}
                setValue={setXQty}
              />
            </View>
          </View>
        ) : (
          <View />
        )
      ) : (
        <View />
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
