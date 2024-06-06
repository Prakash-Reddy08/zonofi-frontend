import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import _ from 'lodash';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { displayDateTime } from '@zonofi/pubnub-common';
import { ForwardMessageView } from '../forward-message';

export interface DataKeys {
  keyName: string;
  isTitle?: boolean;
  format?: (val: string) => string;
}

interface ListMessageWrapperProps<T> {
  headerText: string;
  note?: string;
  data: T[];
  dataKeys: DataKeys[];
  title: string;
  onItemClick?: (id: string) => void;
  isOwn?: boolean;
  fname?: string;
  latestTimeToken: string;
  extraText?: string;
  isForwarded?: boolean;
}

export const ListMessageWrapper = <T,>({
  headerText,
  note,
  data,
  dataKeys,
  title,
  onItemClick,
  isOwn = false,
  fname,
  latestTimeToken,
  extraText,
  isForwarded,
}: ListMessageWrapperProps<T>) => {
  const displayData = Object.fromEntries(
    data.map((item) => [
      item?.['id'] as string,
      dataKeys
        .map(({ keyName, format, isTitle }) => {
          const value = item?.[keyName] as string;
          return format
            ? { value: format(value), isTitle }
            : { value, isTitle };
        })
        .filter((x) => !_.isEmpty(x.value)),
    ])
  );
  const part = isOwn ? 'right' : 'left';

  return (
    <View
      style={[
        globalStyles.gap4,
        globalStyles.chatBox,
        isOwn ? globalStyles.chatBoxRight : globalStyles.chatBoxLeft,
        {
          paddingHorizontal: 0,
          paddingTop: 0,
          width: ACTUAL_WIDTH * 0.6,
        },
      ]}
    >
      {isForwarded && (
        <View style={[globalStyles.mL10, globalStyles.mT10]}>
          <ForwardMessageView />
        </View>
      )}
      {!isOwn && fname && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.borderRdTop16,
            globalStyles.mL12,
            globalStyles.mT8,
            { color: colors['lightTheme'].chat[part].headerName },
          ]}
        >
          {fname}
        </Text>
      )}
      <View
        style={[
          globalStyles.pH16,
          globalStyles.pV8,

          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].chat[part].headerBg },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,

            { color: colors['lightTheme'].black },
          ]}
        >
          {headerText}
        </Text>
      </View>
      <FlatList
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
        data={Object.entries(displayData)}
        renderItem={({ item, index }) => (
          <View key={index} style={styles.listItem}>
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.lineHeight20,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {`${index + 1}. `}
              {item[1].map(({ value, isTitle }, i) => (
                <Text key={i}>
                  {isTitle ? (
                    <Text
                      onPress={() => onItemClick?.(item[0])}
                      style={[
                        styles.listItemTitle,
                        globalStyles.ttHovesRegular16,
                        globalStyles.lineHeight20,
                        {
                          letterSpacing: 0.16,
                        },
                      ]}
                    >
                      {value}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        globalStyles.ttHovesRegular16,
                        globalStyles.lineHeight20,
                        {
                          color: colors['lightTheme'].primaryTextBlack,
                        },
                      ]}
                    >
                      {value}
                    </Text>
                  )}

                  {/* seperator  '|' */}
                  {i !== item[1].length - 1 && (
                    <Text
                      style={[
                        globalStyles.ttHovesRegular16,
                        globalStyles.lineHeight20,
                        {
                          color: colors['lightTheme'].primaryTextBlack,
                        },
                      ]}
                    >
                      {` | `}
                    </Text>
                  )}
                </Text>
              ))}
            </Text>
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
      />
      {Boolean(note?.length) && (
        <Text
          style={[
            styles.note,
            globalStyles.ttHovesRegular16,
            globalStyles.pH16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {note}
        </Text>
      )}
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.mL16,
          { color: colors['lightTheme'].chat[part].time },
        ]}
      >
        {displayDateTime(latestTimeToken || '0', 'time')}
      </Text>
      {Boolean(extraText) && (
        <Text
          style={[
            styles.extra,
            globalStyles.pT8,
            globalStyles.pH16,
            globalStyles.ttHovesRegular16,
            globalStyles.lineHeight16,
            {
              color: colors['lightTheme'].primaryTextBlack,
              letterSpacing: 0.16,
            },
          ]}
        >
          {extraText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 12,
    borderRadius: 12,
  },
  headerText: {
    color: '#fff',
  },
  content: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listItem: {
    marginVertical: 8,
  },
  listItemTitle: {
    color: '#0067FF',
    textDecorationLine: 'underline',
  },
  note: {
    color: '#333',
    fontStyle: 'italic',
  },
  extra: {
    borderTopWidth: 1,
    borderTopColor: colors['lightTheme'].grey50Opacity,
  },
});
