import React, { Ref, forwardRef } from 'react';
import {
  AnimatedSearchBar,
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
} from '../../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import {
  RecentSearchTypes,
  dispatch,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { LedgerSearchView } from './ledger-search-view';

interface LedgerSearchModalProps {}

export const LedgerSearchModal = forwardRef(
  (props: LedgerSearchModalProps, ref: Ref<FullScreenModalWrapperHandle>) => {
    return (
      <FullScreenModalWrapper ref={ref}>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.borderRdTop12,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.LEDGER}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <LedgerSearchView />
      </FullScreenModalWrapper>
    );
  },
);
