import React from 'react';
import { Text, View, FlatList } from 'react-native';
import TeamLists from './TeamLists';

// removed seller store

// import { ISentInvites } from '@zonofi/seller-store';

// interface Props {
//   teamInvitesList: ISentInvites[];
// }

const renderFlatListView = (props) => {
  const { teamInvitesList } = props;
  return (
    <View style={{ marginVertical: 20 }}>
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
