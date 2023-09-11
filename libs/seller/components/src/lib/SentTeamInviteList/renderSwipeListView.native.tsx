import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { SwipeListView } from '.';
import Icon from 'react-native-easy-icon';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import TeamLists from './TeamLists';

// removed seller store

// import { ISentInvites } from '@zonofi/seller-store';

// interface Props {
//   teamInvitesList: ISentInvites[];
// }
const renderSwipeListView = (props) => {
  const { teamInvitesList } = props;

  const onRowDidOpen = (rowKey, rowMap) => {
    console.log('This row opened', rowKey);
  };

  const closeRow = (rowMap, rowKey) => {
    if (rowMap[rowKey]) {
      rowMap[rowKey].closeRow();
    }
  };

  const deleteRow = (rowMap, rowKey) => {
    closeRow(rowMap, rowKey);
  };

  return (
    <View style={{ marginTop: 20 }}>
      <SwipeListView
        //@ts-ignore
        contentContainerStyle={{ marginTop: 20 }}
        recalculateHiddenLayout={true}
        stopLeftSwipe={1}
        keyExtractor={(item) => item.id}
        data={teamInvitesList}
        renderItem={(data) => {
          return <TeamLists item={data.item} />;
        }}
        // previewRowKey="0"
        keyboardDismissMode="on-drag"
        ListFooterComponent={() => {
          return <View style={{ height: 100 }} />;
        }}
        renderHiddenItem={(data, rowMap) => (
          <View style={styles.rowBack}>
            <TouchableOpacity
              style={[styles.backRightBtn, styles.backRightBtnBackground]}
              onPress={(_) => deleteRow(rowMap, data.item)}
            >
              <Icon
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                color={"#fff"}
                size={30}
                name="trash"
                type="ionicon"
              />
            </TouchableOpacity>
          </View>
        )}
        rightOpenValue={-75}
        previewRowKey="0"
        keyboardShouldPersistTaps="handled"
        onRowDidOpen={onRowDidOpen}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  rowBack: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 15,
  },
  backRightBtn: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    width: '90rem',
    height: '80rem',
  },
  backRightBtnBackground: {
    backgroundColor: 'transparent',
    right: '0rem',
  },
});

export default renderSwipeListView;
