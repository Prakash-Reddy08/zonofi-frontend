import { Button, colors, fontConfig, InputField } from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FirmCreationFormProps {
  navigate: () => void;
}

export const FirmCreationForm: React.FC<FirmCreationFormProps> = ({
  navigate,
}) => {
  const [editable, setEditable] = useState(false);
  const onSubmit = () => {
    setEditable(false);
    navigate();
  };
  return (
    <View>
      <View style={styles.rowCenter}>
        <Text style={styles.boldText}>Firm Details</Text>
        {!editable && (
          <Button
            variant="gradient"
            text="EDIT"
            gradientColors={Object.values(colors.darkBlueLinearGradient)}
            onPress={() => setEditable(true)}
            style={styles.editButton}
          />
        )}
      </View>
      <View style={styles.row}>
        <View style={styles.leftHalf}>
          <InputField
            label={'Firm Name*'}
            validationRules={[]}
            editable={editable}
            initialValue="Padmasri Estate"
          />
          <InputField
            label={'GST Number*'}
            validationRules={[]}
            editable={editable}
            initialValue="22AAAAA0000A1Z5"
            disabled={true}
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={'Email Id*'}
            validationRules={[]}
            editable={editable}
            initialValue="padmasri.estate@gmail.com"
            disabled={true}
          />
        </View>
      </View>
      <Text style={styles.boldText16}>Firm Address</Text>
      <View style={styles.row}>
        <View style={styles.leftHalf}>
          <InputField
            label={'Address*'}
            validationRules={[]}
            editable={editable}
            initialValue="Padmasri Estates, Shah Kote, Bandlaguda"
          />
          <View style={styles.row}>
            <View style={styles.leftHalf}>
              <InputField
                label={'State*'}
                validationRules={[]}
                editable={editable}
                initialValue="Telangana"
              />
            </View>
            <View style={styles.rightHalf}>
              <InputField
                label={'Country*'}
                validationRules={[]}
                editable={editable}
                initialValue="India"
              />
            </View>
          </View>
        </View>
        <View style={[styles.row, styles.rightHalf]}>
          <View style={styles.leftHalf}>
            <InputField
              label={'Pin Code*'}
              validationRules={[]}
              editable={editable}
              initialValue="500023"
            />
          </View>
          <View style={styles.rightHalf}>
            <InputField
              label={'City*'}
              validationRules={[]}
              editable={editable}
              initialValue="Hyderabad"
            />
          </View>
        </View>
      </View>
      <Text style={styles.boldText16}>License Details</Text>
      <View style={[styles.row, styles.leftHalf]}>
        <View style={styles.leftHalf}>
          <InputField
            label={'DL Number'}
            validationRules={[]}
            editable={false}
            initialValue="D7788999QW34"
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={'Expire Date'}
            validationRules={[]}
            editable={false}
            initialValue="12/02/26"
          />
        </View>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text={editable ? 'Save & Continue' : 'Continue'}
        outerStyle={styles.button}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  boldText: {
    ...fontConfig.default.segoeBold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.eerieBlack.teritiary,
  },
  boldText16: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.eerieBlack.teritiary,
  },
  editButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginHorizontal: 5,
    borderRadius: 4,
  },
  editText: {
    color: colors.manatee.color,
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeBold,
  },
  row: {
    flexDirection: 'row',
  },
  leftHalf: { width: '50%', paddingRight: 5 },
  rightHalf: { width: '50%', paddingLeft: 5 },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(20),
  },
});

export default FirmCreationForm;
