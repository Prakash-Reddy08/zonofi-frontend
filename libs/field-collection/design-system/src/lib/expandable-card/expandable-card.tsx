import { fontConfig } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider, List } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface ExpandableCardProps {
  left: React.ReactNode;
  list: React.ReactNode[] | null;
  sectionStyle?: StyleProp<ViewStyle>;
}

export const ExpandableCard: React.FC<ExpandableCardProps> = ({
  left,
  list,
  sectionStyle,
}) => {
  const [expanded, setExpanded] = React.useState(false);
  const accordionStyleProps = expanded
    ? ({
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      } as const)
    : ({
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
      } as const);
  return (
    <List.Section style={sectionStyle}>
      <List.Accordion
        title=""
        expanded={expanded}
        onPress={() => {
          setExpanded(!expanded);
        }}
        right={() =>
          list && (
            <View style={styles.listAccordionRightContainer}>
              <Text
                style={[
                  styles.showText,
                  {
                    color: expanded
                      ? colors.slateGrey.color
                      : colors.white.color,
                  },
                ]}
              >
                {expanded ? Strings.SHOW_LESS : Strings.SHOW_MORE}
              </Text>
              <Icon
                name={`arrow-circle-${expanded ? 'up' : 'down'}`}
                type="font-awesome"
                color={expanded ? colors.slateGrey.color : colors.white.color}
                size={12}
              />
            </View>
          )
        }
        left={() => left}
        style={[styles.listAccordion, { ...accordionStyleProps }]}
      >
        <Divider style={styles.divider} />
        {list}
      </List.Accordion>
    </List.Section>
  );
};

const styles = StyleSheet.create({
  listAccordion: {
    backgroundColor: colors.charlestonGrey.color,
    padding: 10,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    overflow: 'hidden',
  },
  listAccordionRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 25,
    right: -4,
  },
  showText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    paddingRight: wp(2),
  },
  divider: { backgroundColor: colors.slateGrey.color, marginHorizontal: wp(3) },
});
