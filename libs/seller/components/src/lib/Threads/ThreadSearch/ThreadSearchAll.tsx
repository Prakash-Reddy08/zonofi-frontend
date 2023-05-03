import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import {
  ThreadMembers as Members,
  GroupThread,
  IssueThread,
} from './ThreadsSearchSections';

// removed seller store

// import { threadOperations, userOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import { isWeb } from '@zonofi/seller-helpers';

const ThreadSearchAll = (props) => {
  const [searchThread, setSearchThread] = useState();
  // const {
  //   threadSearch,
    // getMemberSearch,
    // user,
    // createSingleThread,
  //   setThreadSearch,
  //   threadChannels,
  // } = props;
  // const workspaceId = user.workspaceId;
  // useEffect(() => {
  //   getSearchData();
  // }, [threadSearch]);

  // const getSearchData = async () => {
  //   const searchText = threadSearch?.trim();
  //   if (searchText.length > 2) {
  //     const res = await getMemberSearch({
  //       workspaceId,
  //       threadSearch: searchText,
  //     });
  //     setSearchThread(res);
  //   }
  // };

  return (
    <>
      <ScrollView
        style={{
          height: !isWeb() && 620,
        }}
      >
        <View
          style={{
            position: 'relative',
            top: 20,
            marginBottom: isWeb() ? '7rem' : '69%',
          }}
        >
          {/* {searchThread && (
            <Members
              //@ts-ignore
              searchThread={searchThread?.members}
              setThreadSearch={setThreadSearch}
              createSingleThread={createSingleThread}
              workspaceId={user.workspaceId}
              threadChannels={threadChannels}
            />
          )} */}
          {/* <GroupThread
            searchThread={searchThread}
            setThreadSearch={setThreadSearch}
          />
          <IssueThread
            searchThread={searchThread}
            setThreadSearch={setThreadSearch}
          /> */}
        </View>
      </ScrollView>
    </>
  );
};

const mapStateToProps = (props) => {
  // let user = userOperations.getUser();

  // return {
  //   user,
  // };
};

const mapDispatchToProps = {
  // getMemberSearch: threadOperations.getMemberSearch,
  // createSingleThread: threadOperations.createSingleThread,
};

export default connect(mapStateToProps, mapDispatchToProps)(ThreadSearchAll);
