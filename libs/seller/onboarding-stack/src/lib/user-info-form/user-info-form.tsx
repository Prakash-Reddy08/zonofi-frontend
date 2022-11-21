import { Button } from '@zonofi/seller-design-system';
import { InputFormValuesUserCreation } from '@zonofi/seller-utilities';
import { InputForm, Strings } from '@zonofi/shared';
import React, { useState } from 'react';
import { View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UserInfoFormProps {
  navigate: () => void;
}

export const UserInfoForm: React.FC<UserInfoFormProps> = ({ navigate }) => {
  const inputs = InputFormValuesUserCreation;
  const [isValid, setIsValid] = useState(false);
  return (
    <View>
      <View style={{ paddingVertical: hp(3) }}>
        <InputForm
          inputs={inputs}
          onValuesChanged={(values) =>
            setIsValid(
              values.every((element) => {
                return element.isValid;
              })
            )
          }
        />
      </View>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.SAVE_AND_CONTINUE}
        onPress={navigate}
      />
    </View>
  );
};

export default UserInfoForm;
