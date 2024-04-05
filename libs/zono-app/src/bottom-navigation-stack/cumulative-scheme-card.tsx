import { Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { colors, globalStyles } from '../styles';
import {
  CumulativeScheme,
  dispatch,
  getLinkedWorkspaces,
  store,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface Props {
  scheme: CumulativeScheme;
}

export const CumulativeSchemeCard: React.FC<Props> = ({ scheme }) => {
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const foundPrincipal = linkedWorkSpaces.find(
    (linkedWorkSpace) =>
      linkedWorkSpace.principalWorkspaceId === scheme.workspaceId
  );
  const navigation = useNavigation();

  const onPress = () => {
    if (foundPrincipal) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces?.[0].spaceName,
          id: linkedWorkSpaces?.[0]?.id,
          inviteId: linkedWorkSpaces?.[0]?.inviteId,
          principalWorkspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
          spaceName: linkedWorkSpaces?.[0]?.spaceName,
          workspaceId: linkedWorkSpaces?.[0]?.clientWorkspaceId,
          profilePic: linkedWorkSpaces?.[0]?.profilePic,
          customerCode: linkedWorkSpaces?.[0]?.customerCode,
        })
      );
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        params: {
          id: 1,
        },
      });
    }
  };
  
  return (
    <LinearGradient
      colors={['#965BFF', '#35A9FF', '#0AECAF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        globalStyles.borderRd16,
        globalStyles.p20,
        globalStyles.flexColJcSpaceBetn,
        {
          width: ACTUAL_WIDTH * 0.94,
          height: ACTUAL_HEIGHT * 0.2,
        },
      ]}
    >
      <View style={[globalStyles.gap8]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.SUMMER_SALE}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].white, maxWidth: ACTUAL_WIDTH * 0.5 },
          ]}
        >
          {Strings.SCHEME_OFFER_DETAIL}
        </Text>
      </View>
      <TouchableOpacity onPress={onPress}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.borderRd16,
            globalStyles.borderSolid,
            globalStyles.alignSelfFlexStart,
            globalStyles.p6,
            {
              color: colors['lightTheme'].white,
              borderColor: colors['lightTheme'].white,
            },
          ]}
        >
          {' '}
          {Strings.ORDER_NOW}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};
