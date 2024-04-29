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
  CreateSchemeInputs,
  dispatch,
  getSelectedScheme,
  getSelectedTab,
  updateSelectedScheme,
  updateSelectedTab,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import DiscountPopUp from '../discount-pop-up/discount-pop-up';

/* eslint-disable-next-line */
export interface CreateSchemeFormProps {
  inputFormParams: CreateSchemeInputs;
  setInputFormParams: (val: CreateSchemeInputs) => void;
}

const DATETIME_DISPLAY_FORMAT = 'MMM D[,] YYYY';

const SCHEMES_LIST = [SchemeTypes.BUYXGETY, SchemeTypes.PRODUCTDISCOUNT];
const SCHEMES_LIST_DISPLAY = SCHEMES_LIST.map((item, index) => {
  return {
    mainText: _.startCase(item.split('_').join(' ')),
    id: index.toString(),
  };
});

export const CreateSchemeForm: React.FC<CreateSchemeFormProps> = ({
  inputFormParams,
  setInputFormParams,
}) => {
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [isPercent, setIsPercent] = useState(true);

  const setStartDate = (date: string) => {
    setInputFormParams({ ...inputFormParams, startsAt: date });
  };

  const setEndDate = (date: string) => {
    setInputFormParams({ ...inputFormParams, endsAt: date });
  };

  const setXQty = (qty: number) => {
    setInputFormParams({ ...inputFormParams, qtyX: qty.toString() });
  };

  const setYQty = (qty: number) => {
    setInputFormParams({ ...inputFormParams, qtyY: qty.toString() });
  };

  const setMinQty = (qty: number) => {
    setInputFormParams({ ...inputFormParams, minimumQty: qty.toString() });
  };

  const setDiscount = (qty: number) => {
    setInputFormParams({ ...inputFormParams, discountPercentage: qty });
  };

  const getButtonText = (type: SchemeActionButtons) => {
    switch (type) {
      case SchemeActionButtons.ACTIONS:
        return Strings.ACTIONS;
      case SchemeActionButtons.CONDITIONS:
        return Strings.CONDITIONS;
      case SchemeActionButtons.CONTENT:
        return Strings.CONTENT;
    }
  };

  const onSelectScheme = (id: string) => {
    dispatch(updateSelectedScheme(SCHEMES_LIST[Number(id)]));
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
            label={Strings.ENTER_PROMOTION_CODE}
            initialValue={inputFormParams?.promotionCode}
            validationRules={[valueRequired]}
            onChangeText={(text) =>
              setInputFormParams({ ...inputFormParams, promotionCode: text })
            }
          />
        </View>
        <View style={styles.width48}>
          <FloatingLabelInput
            label={Strings.ENTER_NAME}
            initialValue={inputFormParams?.name}
            validationRules={[valueRequired]}
            onChangeText={(text) =>
              setInputFormParams({ ...inputFormParams, name: text })
            }
          />
        </View>
      </View>
      <View style={[styles.container, styles.width70, { marginBottom: 3 }]}>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_START_DATE}
            setValue={setStartDate}
          />
        </View>
        <View style={styles.width48}>
          <DateTimePicker
            displayFormat={DATETIME_DISPLAY_FORMAT}
            label={Strings.ENTER_END_DATE}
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
            initialValue={[
              SCHEMES_LIST_DISPLAY[
                SCHEMES_LIST.findIndex((x) => x === selectedScheme)
              ],
            ]}
          />
        </View>
        <View style={styles.width48}>
          <SelectDropDown
            title={Strings.SELECT_CUSTOMER_GROUPS}
            optionList={[]}
            multiSelect={true}
            initialValue={[]}
          />
        </View>
      </View>
      <View
        style={[styles.container, styles.width70, { paddingVertical: '2%' }]}
      >
        <View style={[styles.width48, styles.container]}>
          {renderOptionButtons(SchemeActionButtons.CONDITIONS)}
          {renderOptionButtons(SchemeActionButtons.ACTIONS)}
          {/* {renderOptionButtons(SchemeActionButtons.RULEINFO)} */}
          <View style={{ width: '30%' }} />
        </View>
      </View>
      {selectedScheme === SchemeTypes.BUYXGETY ? (
        selection !== SchemeActionButtons.RULEINFO ? (
          selection === SchemeActionButtons.CONDITIONS ? (
            <View style={[styles.width70, styles.rowCenter]}>
              <Text style={styles.text}>{Strings.X_QTY}</Text>
              <View style={{ width: '30%' }}>
                <IncrementDecrementInput
                  value={Number(inputFormParams?.qtyX ?? 0)}
                  setValue={setXQty}
                />
              </View>
            </View>
          ) : (
            <View style={[styles.width70, styles.rowCenter]}>
              <Text style={styles.text}>{Strings.Y_QTY}</Text>
              <View style={{ width: '30%' }}>
                <IncrementDecrementInput
                  value={Number(inputFormParams?.qtyY ?? 0)}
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
            <Text style={styles.text}>{Strings.MINIMUM_QTY}</Text>
            <View style={{ width: '30%' }}>
              <IncrementDecrementInput
                value={Number(inputFormParams?.minimumQty ?? 0)}
                setValue={setMinQty}
              />
            </View>
          </View>
        ) : selection === SchemeActionButtons.ACTIONS ? (
          <View style={[styles.width70, styles.rowCenter]}>
            <View style={{ width: '11%' }}>
              <DiscountPopUp
                isPercent={isPercent}
                setIsPercent={setIsPercent}
              />
            </View>
            <View style={{ width: '30%' }}>
              <IncrementDecrementInput
                value={inputFormParams?.discountPercentage ?? 0}
                setValue={setDiscount}
                percentage={isPercent}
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

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
