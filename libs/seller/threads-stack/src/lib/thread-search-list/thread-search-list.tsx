import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import {
  useAppSelector,
  getWorkspace,
  useLazyGetThreadSearchQuery,
  SearchedThreadResponse,
} from '@zonofi/seller-rtk-store';
import {
  GroupThreadList,
  IssueThreadList,
  MembersList,
} from '@zonofi/seller-threads-stack';

interface ThreadSearchListProps {
  threadSearch: string;
  setThreadSearch: (val: string) => void;
}

const ThreadSearchList: React.FC<ThreadSearchListProps> = ({
  threadSearch,
  setThreadSearch,
}) => {
  const [searchedThreadData, setSearchedThreadData] =
    useState<SearchedThreadResponse>();
  const workspaceData = useAppSelector(getWorkspace);
  const [getSerchedThreads, response] = useLazyGetThreadSearchQuery();

  useEffect(() => {
    getSearchData();
  }, [threadSearch]);

  const getSearchData = async () => {
    const searchText = threadSearch?.trim();
    if (searchText.length > 2) {
      const res = await getSerchedThreads({
        workspaceId: workspaceData?.id,
        threadSearch: searchText,
      });
      setSearchedThreadData(res?.data);
    }
  };

  return (
    <ScrollView
      style={{
        height: '100%',
      }}
    >
      <View
        style={{
          position: 'relative',
          top: 20,
          marginBottom: '7rem',
        }}
      >
        {searchedThreadData?.members && (
          <MembersList
            searchedThreadData={searchedThreadData}
            setThreadSearch={setThreadSearch}
          />
        )}
        {searchedThreadData?.groupThreads && (
          <GroupThreadList
            searchedThreadData={searchedThreadData}
            setThreadSearch={setThreadSearch}
          />
        )}
        {searchedThreadData?.issueThreads && (
          <IssueThreadList
            searchedThreadData={searchedThreadData}
            setThreadSearch={setThreadSearch}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default ThreadSearchList;
