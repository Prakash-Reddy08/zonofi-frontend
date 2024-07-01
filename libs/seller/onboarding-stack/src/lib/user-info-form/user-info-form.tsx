import {
  updateUserCreationFormValues,
  updateUserCreationValid,
} from '@zonofi/seller-rtk-store';
import { InputFormValuesUserCreation } from '@zonofi/seller-utilities';
// import { InputForm } from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface UserInfoFormProps {}

export const UserInfoForm: React.FC<UserInfoFormProps> = () => {
  const dispatch = useDispatch();

  return (
    <View style={{ paddingVertical: hp(3) }}>
      {/* <InputForm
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
      /> */}
    </View>
  );
};

export default UserInfoForm;
