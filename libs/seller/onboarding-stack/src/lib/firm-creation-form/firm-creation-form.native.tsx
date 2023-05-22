import { Button } from '@zonofi/seller-design-system';
import { getPrincipalInvite, updateFirmName } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import { ZonoLogo } from '@zonofi/zono-money-design-system';
import _ from 'lodash';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface FirmCreationFormProps {
  navigate: () => void;
  editable?: boolean;
  setEditable?: (state: boolean) => void;
}

export const FirmCreationForm: React.FC<FirmCreationFormProps> = ({
  navigate,
}) => {
  const dispatch = useDispatch();
  const principalInvite = useAppSelector(getPrincipalInvite);
  let name = '';
  if (principalInvite.length > 0) {
    name = principalInvite[0]?.inviteDetails?.companyName;
    dispatch(updateFirmName(name));
  }
  const [firmName, setfirmName] = useState(name);
  const [isValid, setIsValid] = useState(!_.isEmpty(firmName));
  return (
    <>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.center}
        enableOnAndroid={true}
      >
        <View style={styles.center}>
          <ZonoLogo align="latest" />
        </View>
        <View>
          <Text style={styles.heading}>{Strings.NAME_YOUR_FIRM}</Text>
          <Text style={styles.desc}>{Strings.CREATE_FIRM_DESC}</Text>
        </View>
        <View style={{ marginVertical: hp(2) }}>
          <FloatingLabelInput
            label={Strings.ENTER_FIRM_NAME}
            initialValue={firmName}
            validationRules={[valueRequired]}
            onChangeText={(text) => setfirmName(text)}
            onValidate={(isValid, text) => {
              setIsValid(isValid);
              if (isValid) {
                dispatch(updateFirmName(text));
              }
            }}
            cursorHidden={false}
          />
        </View>
      </KeyboardAwareScrollView>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.NEXT}
        onPress={navigate}
        disabled={!isValid}
      />
    </>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    // flex: 1,
  },
  heading: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.manatee.color,
    letterSpacing: 1.4,
    lineHeight: 27,
    textAlign: 'center',
  },
  desc: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    textAlign: 'center',
    lineHeight: 25,
    marginHorizontal: wp(5),
  },
});

export default FirmCreationForm;
