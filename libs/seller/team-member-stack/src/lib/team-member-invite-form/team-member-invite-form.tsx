import React, { useState, useEffect } from 'react';
import {
  colors,
  ErrorVariants,
  FloatingLabelInput,
  fontConfig,
  InputKeyboardType,
  mobileNumberValidate,
  nameValidate,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import { Button, Z_SVGS } from '@zonofi/seller-design-system';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useAppSelector } from '@zonofi/seller-utilities';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch } from 'react-redux';
import {
  getWorkspaceId,
  showToast,
  useLazyGetChannelMembersSentInviteQuery,
  useSendTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface TeamMemberInviteFormProps {
  navigate: () => void;
}
const MASK_PATTERN = '9999999999';

export const TeamMemberInviteForm: React.FC<TeamMemberInviteFormProps> = ({
  navigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [valid, setValid] = useState({ name: false, mobile: false });
  const [post, response] = useSendTeamMemberInviteMutation();
  const workspaceID = useAppSelector(getWorkspaceId);
  const [fetch] = useLazyGetChannelMembersSentInviteQuery();
  const dispatch = useDispatch();

  const onSend = () => {
    if (valid.name && valid.mobile) {
      post({
        senderWorkspaceId: workspaceID,
        invites: [
          {
            name: fullName,
            phone: `091${mobile}`,
          },
        ],
      });
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Team Member invited',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      fetch({ workspaceId: workspaceID });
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
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        contentContainerStyle={styles.container}
      >
        <Z_SVGS.Team
          //@ts-ignore
          height={40}
          width={70}
        />
        <Text style={styles.regularText}>{Strings.ADD_TEAM_GET_STARTED}</Text>
        <FloatingLabelInput
          label={Strings.ENTER_FULL_NAME}
          initialValue={fullName}
          validationRules={[nameValidate, valueRequired]}
          onChangeText={(text) => setFullName(text)}
          onValidate={(isValid) => {
            setValid({ ...valid, name: isValid });
          }}
          cursorHidden={false}
        />
        <FloatingLabelInput
          label={Strings.ENTER_MOBILE_NUMBER}
          initialValue={mobile}
          validationRules={[mobileNumberValidate, valueRequired]}
          onChangeText={(text) => setMobile(text)}
          onValidate={(isValid) => {
            setValid({ ...valid, mobile: isValid });
          }}
          mask={{
            mask: MASK_PATTERN,
          }}
          keyboardType={InputKeyboardType.PHONE}
          maxLength={10}
          cursorHidden={false}
        />
      </KeyboardAwareScrollView>
      <Button
        variant={valid.name && valid.mobile ? 'gradient' : 'plain'}
        text={Strings.SEND_INVITE}
        onPress={onSend}
        disabled={!(valid.name && valid.mobile)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: hp(10),
    paddingHorizontal: wp(15),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.platinum.color,
    textAlign: 'center',
    paddingVertical: hp(2),
  },
});

export default TeamMemberInviteForm;
