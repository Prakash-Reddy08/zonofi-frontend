import { colors, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import EmptyView from '../empty-view/empty-view';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface SearchBarPopUpProps {
  data?: any;
  handleKeyEnter: (text: string) => void;
  renderSearchCard: (item: any, search: string) => JSX.Element;
  onClickCancel: () => void;
  onSearchSubmit: (text: string) => void;
}

export const SearchBarPopUp: React.FC<SearchBarPopUpProps> = ({
  data,
  handleKeyEnter,
  renderSearchCard,
  onClickCancel,
  onSearchSubmit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [text, setText] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  const onCancel = () => {
    setText('');
  };

  const inputRef = useRef(null) as any;
  const componentRef = useRef<any>(null);

  const checkVisibility = () => {
    if (!componentRef.current) {
      return;
    }
    const { top, bottom } = componentRef.current.getBoundingClientRect();
    const isVisible = top >= 0 && bottom <= window.innerHeight;
    setIsVisible(isVisible);
  };

  useEffect(() => {
    if (isVisible) {
      checkVisibility();
    }
  }, [text]);

  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef.current.focus();
  }, []);
  const onSubmit = (text: string) => {
    if (text.length > 1) {
      onSearchSubmit(text);
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleKeyEnter && handleKeyEnter(text);
    }
  };

  return (
    <>
      <View style={styles.root}>
        <View style={styles.container}>
          <Icon
            type={'feather'}
            name={'search'}
            size={20}
            style={{ marginRight: 10 }}
            color={colors.gray.primary}
          />
          <TextInput
            style={{ width: '100%' }}
            value={text}
            onKeyPress={handleKeyDown}
            onChangeText={(txt) => {
              setText(txt);
              onSubmit(txt);
            }}
            ref={inputRef}
          />
          <TouchableOpacity onPress={onCancel}>
            <Icon
              type={'antdesign'}
              name={'close'}
              color={theme.text.primary}
              size={20}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.cancel}>
          <Text
            style={[
              styles.cancelText,
              {
                color: colors.steelBlue.color,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
            onPress={onClickCancel}
          >
            Cancel
          </Text>
        </View>
      </View>
      <ScrollView
        // horizontal
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={true}
        scrollEnabled
        style={[
          styles.emptyBox,
          {
            top: isVisible ? '100%' : 'initial',
            bottom: isVisible ? 'initial' : '100%',
            minHeight: !_.isEmpty(text) ? '30vh' : 0,
            minWidth: 550,
            padding: !_.isEmpty(text) ? 10 : 0,
            maxHeight: hp(33),
            backgroundColor: theme.enableEdit
              ? theme.table.card
              : colors.white.color,
          },
        ]}
        ref={componentRef}
      >
        {!_.isEmpty(text) &&
          text?.length > 2 &&
          !_.isEmpty(data) &&
          renderSearchCard && (
            <FlatList
              data={data}
              renderItem={({ item }) => renderSearchCard(item, text)}
              scrollEnabled={true}
              nestedScrollEnabled={true}
              bounces={false}
              contentContainerStyle={{
                maxHeight: hp(30),
              }}
            />
          )}
        {!_.isEmpty(text) && _.isEmpty(data) && (
          <EmptyView
            image={SVGS.NoSearchResults}
            header={'No Search Results Found.'}
            subHeader={' '}
          />
        )}
      </ScrollView>
    </>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: '1%',
  },
  container: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#5281B080',
    flexDirection: 'row',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  cancel: {
    width: '10%',
  },
  cancelText: {
    marginHorizontal: 'auto',
  },
  emptyBox: {
    position: 'absolute',
    // top: '100%',
    // marginTop: 50,
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 10,
    elevation: 3,
    width: '100%',
    // minHeight: '30vh',
    // padding: 10,
  },
});
