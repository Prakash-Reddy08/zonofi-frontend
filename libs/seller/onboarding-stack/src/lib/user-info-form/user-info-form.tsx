import {
  updateUserCreationFormValues,
  updateUserCreationValid,
} from '@zonofi/seller-rtk-store';
import { InputFormValuesUserCreation } from '@zonofi/seller-utilities';
import { InputForm } from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import UserCreationButton from '../user-creation-button/user-creation-button';

/* eslint-disable-next-line */
export interface UserInfoFormProps {
  navigate: () => void;
}

export const UserInfoForm: React.FC<UserInfoFormProps> = ({ navigate }) => {
  const dispatch = useDispatch();

  return (
    <View>
      <View style={{ paddingVertical: hp(3) }}>
        <InputForm
          inputs={InputFormValuesUserCreation}
          onValuesChanged={(values) => {
            dispatch(updateUserCreationFormValues(cloneDeep(values)));
            dispatch(
              updateUserCreationValid(
                values.every((element) => {
                  return element?.isValid;
                })
              )
            );
          }}
        />
      </View>
      <UserCreationButton navigate={navigate} />
    </View>
  );
};

export default UserInfoForm;
