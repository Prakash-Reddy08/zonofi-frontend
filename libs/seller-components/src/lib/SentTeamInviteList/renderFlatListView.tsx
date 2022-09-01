import React from 'react';
import {Text, View, FlatList} from 'react-native';
import TeamLists from './TeamLists';
import {ISentInvites} from '../../State/Ducks/Invites/Types';

interface Props {
  teamInvitesList: ISentInvites[];
}

const renderFlatListView = (props: Props) => {
  const {teamInvitesList} = props;
  return (
    <View style={{marginVertical: 20}}>
      <FlatList
        data={teamInvitesList}
        renderItem={(item) => {
          return <TeamLists item={item.item} />;
        }}
      />
    </View>
  );
};

export default renderFlatListView;
