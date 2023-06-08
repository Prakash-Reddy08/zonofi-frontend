import React, { useState, useEffect, useContext } from 'react';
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
import {  ThemeContext } from '@zonofi/shared';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';

interface ThreadSearchListProps {
  threadSearch: string;
  setThreadSearch: (val: string) => void;
}

const ThreadSearchList: React.FC<ThreadSearchListProps> = ({
  threadSearch,
  setThreadSearch,
}) => {

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const workspaceData = useAppSelector(getWorkspace);
  const [fetch, response] = useLazyGetThreadSearchQuery();

  useEffect(() => {
    getSearchData();
  }, [threadSearch]);

  const getSearchData = async () => {
    const searchText = threadSearch?.trim();
    if (searchText.length > 2) {
      fetch({
        workspaceId: workspaceData?.id,
        threadSearch: searchText,
      });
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
        {response?.data?.members && (
          <MembersList
            searchedThreadData={response?.data}
            setThreadSearch={setThreadSearch}
          />
        )}
        {response?.data?.groupThreads && (
          <GroupThreadList
            searchedThreadData={response?.data}
            setThreadSearch={setThreadSearch}
          />
        )}
        {response?.data?.issueThreads && (
          <IssueThreadList
            searchedThreadData={response?.data}
            setThreadSearch={setThreadSearch}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default ThreadSearchList;
