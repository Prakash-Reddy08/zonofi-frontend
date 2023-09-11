import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import _ from 'lodash';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { titleTruncate } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface headerProps {
  goBack: () => void;
  title: string;
}

const Header = (props: headerProps) => {
  const theme: any = useTheme();
  const { title } = props;
  const { colors } = theme;
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={props.goBack}>
          <Icon
            name="chevron-back"
            type='ionicon'
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </TouchableOpacity>
        <Text
          style={[theme.fonts.bold, theme.fontSize.h1, { color: colors.white }]}
        >
          {titleTruncate(title, 20)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#020203',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hvp(80),
    paddingTop: hvp(20),
    paddingHorizontal: -wp(3),
  },
});

export default Header;
