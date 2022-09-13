import React, { memo } from 'react';
import { Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Entypo, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

const Header = (props) => {
  const theme = useTheme() as any;
  const { setTimelineView, timelineView, onCloseEvent } = props;
  const { fonts } = theme;
  const isDayView = timelineView === 'day';
  const iconSize = 26;
  const iconColor = '#9295a5';
  const selectedIconColor = '#fff';
  const selectedBackgroundColor = { backgroundColor: '#e85b49' };
  const title = isDayView ? 'DAY VIEW' : 'MONTH VIEW';

  return (
    <View style={styles.headerView}>
      <Text style={[styles.headerTitle, fonts.semiBold]}>{title}</Text>
      <View style={styles.viewSwitcher}>
        <View
          style={[
            styles.viewSwitcherIcon,
            isDayView ? selectedBackgroundColor : {},
          ]}
        >
          <Icon
            type="feather"
            color={isDayView ? selectedIconColor : iconColor}
            name="list"
            size={iconSize}
            style={[styles.iconStyle]}
            onPress={() => setTimelineView('day')}
          />
        </View>
        <View
          style={[
            styles.viewSwitcherIcon,
            isDayView ? {} : selectedBackgroundColor,
          ]}
        >
          <Icon
            type="material-community"
            color={!isDayView ? selectedIconColor : iconColor}
            name="calendar-month"
            size={iconSize}
            style={[styles.iconStyle]}
            onPress={() => setTimelineView('month')}
          />
        </View>
      </View>
      <Icon
        type="entypo"
        onPress={onCloseEvent}
        style={styles.crossIconStyle}
        name="cross"
        color={iconColor}
        size={iconSize}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  headerView: {
    marginTop: 15,
    flexDirection: 'row',
    marginLeft: 20,
    marginRight: 20,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#9295a5',
    fontSize: 14,
    letterSpacing: 1.2,
  },
  viewSwitcher: {
    borderRadius: 6,
    width: 92,
    height: 34,
    backgroundColor: '#1a1b23',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  viewSwitcherIcon: {
    borderRadius: 6,
    width: 42,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    position: 'absolute',
    margin: 'auto',
  },
  crossIconStyle: {
    marginLeft: 10,
  },
});

const preventReRender = (prevProps, nextProps) =>
  prevProps.timelineView === nextProps.timelineView;

export default memo(Header, preventReRender);
