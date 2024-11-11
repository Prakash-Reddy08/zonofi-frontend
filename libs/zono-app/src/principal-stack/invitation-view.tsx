import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InviteModalDetails } from '../types';
import {
  getUserData,
  getWorkspaceId,
  store,
  useAcceptPrincipalInviteMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';
import { Avatar, Text } from '../common';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings } from '../constants';

interface InvitationViewProps {
  selectedInviteDetails: InviteModalDetails;
  bottomSheetRef: React.MutableRefObject<BottomSheetModal>;
}

export const InvitationView: React.FC<InvitationViewProps> = ({
  selectedInviteDetails,
  bottomSheetRef,
}) => {
  const workspaceId = getWorkspaceId(store.getState());
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const user = getUserData(store.getState());

  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (acceptPrincipalInviteResponse?.isSuccess) {
      bottomSheetRef?.current?.close();
    } else {
      if (acceptPrincipalInviteResponse?.isError) {
        setError(Strings.ERROR_SOME_PROBLEM);
      }
    }
  }, [acceptPrincipalInviteResponse]);

  return (
    <View
      key={1}
      style={[globalStyles.flexColumnJcSpaceArnd, globalStyles.flex1]}
    >
      <View style={[globalStyles.flexRowAlCenterJcCenter]}>
        <SVGS.PharmarackVertical height={46} width={80} />
        <Divider
          style={[
            styles.vDivider,
            globalStyles.mL12,
            globalStyles.mR16,
            { backgroundColor: colors['lightTheme'].charcoal },
          ]}
        />
        <Avatar
          profileUrl={selectedInviteDetails?.profilePic}
          title={selectedInviteDetails?.spaceName}
          size={60}
        />
      </View>
      <View style={[globalStyles.alignSelfCenter]}>
        <Text
          style={[globalStyles.ttHovesRegular18, globalStyles.alignSelfCenter]}
        >
          {Strings.ACC_INVITE}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.mB16,
            globalStyles.mT8,
          ]}
        >
          {Strings.INVITATION_GREETING_X.replace(
            'X',
            selectedInviteDetails.spaceName
          )}
        </Text>
        <View style={[]}>
          <HeaderWithSub
            header={Strings.CUSTOMER}
            sub={selectedInviteDetails?.customerCode}
            subFontStyle={globalStyles.ttHovesMedium16}
            containerStyle={[globalStyles.mB10]}
          />
          <HeaderWithSub
            header={Strings.GST_NO}
            sub={selectedInviteDetails?.gstNumber}
            subFontStyle={globalStyles.ttHovesMedium16}
            containerStyle={[globalStyles.mB10]}
          />
          <HeaderWithSub
            header={Strings.FIRM_NAME}
            sub={selectedInviteDetails?.spaceName}
            subFontStyle={globalStyles.ttHovesMedium16}
            containerStyle={[globalStyles.mB10]}
          />
          <HeaderWithSub
            header={Strings.MOBILE_NUM}
            sub={selectedInviteDetails?.mobileNumber}
            subFontStyle={globalStyles.ttHovesMedium16}
            containerStyle={[globalStyles.mB10]}
          />
          <HeaderWithSub
            header={Strings.EMAIL}
            sub={selectedInviteDetails?.emailId}
            subFontStyle={globalStyles.ttHovesMedium16}
          />
        </View>
      </View>

      <View style={[globalStyles.mH12]}>
        <Text
          style={[globalStyles.ttHovesMedium12, globalStyles.textAlignCenter]}
        >
          {Strings.CLICK_ON_ACCEPT}
          <Text
            style={[
              {
                color: colors['lightTheme'].munsellGreen,
                textDecorationLine: 'underline',
                textDecorationColor: colors['lightTheme'].munsellGreen,
              },
            ]}
          >
            {Strings.TERMS_CONDITIONS}
          </Text>
        </Text>
        <TouchableOpacity
          style={[
            globalStyles.borderRd8,
            globalStyles.pV14,
            globalStyles.alignItemsCenter,
            globalStyles.mT16,
            { backgroundColor: colors['lightTheme'].crayolaBlue },
          ]}
          onPress={() => {
            acceptPrincipalInvite({
              inviteId: selectedInviteDetails.id,
              workspaceId: workspaceId,
              phoneNumber: user?.mobile,
            });
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesBold16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.ACCEPT}
          </Text>
        </TouchableOpacity>
      </View>

      {error && (
        <Text
          style={[globalStyles.ttHovesMedium12, globalStyles.textAlignCenter]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  vDivider: { height: 37, width: 1 },
});
