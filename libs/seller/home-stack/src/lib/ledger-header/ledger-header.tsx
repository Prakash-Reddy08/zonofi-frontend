import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  Avatar,
  Header,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface LedgerHeaderProps {
  name: string;
}

export const LedgerHeader: React.FC<LedgerHeaderProps> = ({ name }) => {
  return (
    <Header
      leftContainer={
        <View style={styles.rowContainer}>
          <Avatar title={name} />
          <Text style={styles.spaceName}>{_.startCase(_.camelCase(name))}</Text>
        </View>
      }
      rightContainer={
        <View style={[styles.rowContainer, styles.margin]}>
          <TouchableOpacity style={styles.padding}>
            <Z_SVGS.Search
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.padding}>
            <Z_SVGS.Download
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.padding}>
            <Z_SVGS.Share
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceName: {
    ...fontConfig.default.light,
    fontSize: 20,
    color: colors.white.color,
    paddingLeft: wvp(10),
  },
  padding: { paddingHorizontal: wvp(5) },
  margin: { marginBottom: hvp(5) },
});
