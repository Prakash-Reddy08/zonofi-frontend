import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { colors, fontConfig } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface RenderOrderActionItemsProps {
  handleSelectedMessages: () => void;
}

export const RenderOrderActionItems: React.FC<RenderOrderActionItemsProps> = ({
  handleSelectedMessages,
}) => {
  const renderItem = (title: string) => {
    return (
      <TouchableOpacity
        onPress={() => {}}
        style={{
          flexDirection: 'row',
          paddingVertical: 6,
          alignItems: 'center',
        }}
      >
        <Text
          style={[
            {
              color: colors.white.color,
              paddingLeft: 4,
              alignItems: 'center',
              ...fontConfig.default.regular,
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <TouchableOpacity>
      <div onMouseEnter={handleSelectedMessages}>
        <Popup
          trigger={
            <View>
              <Icon
                type="material-community"
                name="dots-vertical"
                size={30}
                color={colors.metallicSilver.color}
                style={{ paddingRight: 19, marginTop: 14 }}
              />
            </View>
          }
          position={['bottom right', 'bottom left', 'top center']}
          on={['hover', 'focus']}
          closeOnDocumentClick
        >
          <View style={styles.popOverView}>
            <Text style={[styles.popOverTitle]}>MORE OPTIONS</Text>
            {renderItem('Regenerate Order')}
          </View>
        </Popup>
      </div>
    </TouchableOpacity>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: colors.onyx.color,
    paddingLeft: 15,
    paddingVertical: 15,
    borderRadius: 4,
    width: 188,
  },
  popOverTitle: {
    color: colors.manatee.color,
    letterSpacing: 1,
    marginBottom: 5,
    ...fontConfig.default.regular,
  },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
  },
  popOverText: {
    fontSize: 14,
    color: colors.white.color,
    marginTop: 8,
    ...fontConfig.default.bold,
  },
});
export default RenderOrderActionItems;
