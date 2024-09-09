import PagerView from 'react-native-pager-view';
import { InviteModalDetails } from '../types';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Avatar, Text } from '../common';
import { Strings } from '../constants';

interface VerifyMobileNumberViewProps {
  selectedInviteDetails: InviteModalDetails;
  pagerViewRef: React.MutableRefObject<PagerView>;
}

export const VerifyMobileNumberView: React.FC<VerifyMobileNumberViewProps> = ({
  selectedInviteDetails,
  pagerViewRef,
}) => {
  return (
    <View style={[globalStyles.flexColumnJcSpaceArnd, globalStyles.flex1]}>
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
      <View style={[globalStyles.alignSelfCenter, globalStyles.mH20]}>
        <Text
          style={[globalStyles.ttHovesRegular18, globalStyles.alignSelfCenter]}
        >
          {Strings.MOB_NUMBER_VER}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.mB16,
            globalStyles.mT8,
          ]}
        >
          {`${Strings.INVITATION_GREETING_X.replace(
            'X',
            selectedInviteDetails?.spaceName
          )}${Strings.POST_INVITATION_VERIFY_NUM}`}
        </Text>
        <View>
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
        </View>
      </View>

      <View style={[globalStyles.mH12]}>
        <TouchableOpacity
          style={[
            globalStyles.borderRd8,
            globalStyles.pV14,
            globalStyles.alignItemsCenter,
            globalStyles.mT16,
            { backgroundColor: colors['lightTheme'].crayolaBlue },
          ]}
          onPress={() => {
            pagerViewRef.current.setPage(1);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesBold16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.VER_MOBILE_NUM}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  vDivider: { height: 37, width: 1 },
});
