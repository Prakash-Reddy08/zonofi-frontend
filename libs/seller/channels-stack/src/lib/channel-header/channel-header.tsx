import { View, StatusBar } from 'react-native';
import { Appbar } from 'react-native-paper';
import { Avatar, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import { colors } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getMicroAppVisited, getWorkspace } from '@zonofi/seller-rtk-store';
export const ChannelHeader = (props: any) => {
  const { user } = props;
  const userName = user ?? 'Unknown';
  // const { colors } = theme;
  const workspace = useAppSelector(getWorkspace);
  const visited = useAppSelector(getMicroAppVisited);

  return (
    <View>
      {!visited && <StatusBar backgroundColor="#020203" />}
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <View>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
        </View>
        <Appbar.Content
          title={_.startCase(_.camelCase(userName))}
          titleStyle={[
            {
              color: colors.platinum.color,
              fontSize: 24,
              letterSpacing: 1.4,
              ...fontConfig.default.condensedRegular,
            },
          ]}
        />
      </Appbar.Header>
    </View>
  );
};

export default ChannelHeader;
