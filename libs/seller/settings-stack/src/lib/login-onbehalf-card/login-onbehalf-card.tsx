import { Button } from '@zonofi/seller-design-system';
import {
  dispatch,
  logOut,
  showToast,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ErrorVariants,
  FloatingLabelInput,
  fontConfig,
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface LoginOnbehalfCardProps {
  navigation: () => void;
}

export const LoginOnbehalfCard: React.FC<LoginOnbehalfCardProps> = ({
  navigation,
}) => {
  const MASK_PATTERN = '9999999999';
  const [mobileNo, setMobileNo] = useState('');
  const [valid, setValid] = useState(false);
  const [fetchWorkspace, fetchWorkspaceResponse] = useLazyGetWorkspaceQuery();
  const [post, submitResponse] = useLoginOnBehalfMutation();
  const loginOnBehalf = () => {
    if (valid) {
      post({
        mobile: `091${mobileNo}`,
      });
    }
  };

  console.warn(submitResponse);
  useEffect(() => {
    if (submitResponse?.isSuccess) {
      fetchWorkspace();
    } else if (
      submitResponse?.isError &&
      //@ts-ignore
      submitResponse?.error.status === 401
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: submitResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
      dispatch(logOut());
    }
  }, [submitResponse]);
  useEffect(() => {
    if (fetchWorkspaceResponse?.isSuccess) {
      navigation();
    }
  }, [fetchWorkspaceResponse]);
  return (
    <View style={styles.container}>
      <FloatingLabelInput
        mode="flat"
        label={Strings.REPRESENTATIVE_MOBILE_NUMBER}
        prefixText={Strings.MOBILE_PREFIX}
        outlineColor={colors.white.color}
        initialValue={mobileNo}
        maxLength={10}
        validationRules={[valueRequired, mobileNumberValidate]}
        labelStyle={styles.label}
        cursorHidden={false}
        mask={{
          mask: MASK_PATTERN,
        }}
        onChangeText={(value) => setMobileNo(value)}
        onValidate={(isValid) => {
          setValid(isValid);
        }}
        keyboardType={InputKeyboardType.PHONE}
      />
      <Button
        variant={'gradient'}
        text={Strings.LOGIN}
        outerStyle={styles.button}
        onPress={loginOnBehalf}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.manatee.color,
  },
  container: {
    marginVertical: hp(3),
  },
  button: {
    marginTop: hp(6),
  },
});
