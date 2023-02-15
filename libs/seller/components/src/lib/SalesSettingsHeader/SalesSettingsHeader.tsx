//@ts-nocheck
import React from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  ledgerOperations,
  linkedWorkspacesOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

const SalesSettingsHeader = ({ linkedWorkSpaces, workspaceData }) => {
  const theme = useTheme();
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const cfa = route.name === 'cfa';

  const navigateTo = (screen, params = {}) => {
    navigation.navigate(screen, params);
  };

  const tab = (title, selected, onPress, disabled = false) => {
    return (
      <TouchableOpacity
        style={{ marginLeft: '26%' }}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            fonts.bold,
            selected ? styles.selectedTab : styles.tab,
          ]}
        >
          {title}
        </Text>
        {selected && (
          <View
            style={[styles.selectedTabHighlighter, styles.marginLeftTwenty]}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.mainView}>
      <Animated.View>
        <View style={[styles.animatedMainView]}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              justifyContent: 'center',
            }}
          >
            <Icon
              name="chevron-back"
              type="ionicon"
              color={'#ffffff'}
              size={32}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </Pressable>
          <View style={styles.tabView}>
            {tab('CFA', cfa, () => {
              navigateTo('cfa');
            })}
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    width: '100%',
    height: '8vh',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#E85B49',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#E85B49',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  text: {
    fontSize: 12,
    textAlign: 'center',
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
});

const mapStateToProps = ({}, props) => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces()
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  return {
    workspaceData,
    user,
    linkedWorkSpaces,
  };
};
const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SalesSettingsHeader);
