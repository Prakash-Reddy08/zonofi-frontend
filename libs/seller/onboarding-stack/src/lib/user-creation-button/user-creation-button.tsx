import { Button } from '@zonofi/seller-design-system';
import {
  getUserCreationFormValues,
  getUserCreationValid,
  getUserData,
  showToast,
  useCreateUserMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ErrorVariants,
  FormValue,
  Strings,
  UserCreationInfoFormKeys,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface UserCreationButtonProps {
  navigate: () => void;
}

const getValueFromKey = (key: string, formValues: FormValue[]) => {
  const value = formValues.find((value) => value.key === key);
  return value;
};

export const UserCreationButton: React.FC<UserCreationButtonProps> = ({
  navigate,
}) => {
  const isValid = useAppSelector(getUserCreationValid);
  const formValues = useAppSelector(getUserCreationFormValues);
  const userId = useAppSelector(getUserData)?.id;
  const [post, response] = useCreateUserMutation();
  const dispatch = useDispatch();

  const onCreateUser = () => {
    if (!_.isUndefined(userId)) {
      post({
        firstName: !_.isEmpty(formValues)
          ? getValueFromKey(UserCreationInfoFormKeys.NAME, formValues)?.value
          : '',
        id: userId,
        email: getValueFromKey(UserCreationInfoFormKeys.EMAIL, formValues)
          ?.value,
      });
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate();
    } else if (response.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: response?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [response]);

  return (
    <Button
      variant={isValid ? 'gradient' : 'plain'}
      text={Strings.SAVE_AND_CONTINUE}
      onPress={onCreateUser}
      disabled={!isValid}
    />
  );
};

export default UserCreationButton;
