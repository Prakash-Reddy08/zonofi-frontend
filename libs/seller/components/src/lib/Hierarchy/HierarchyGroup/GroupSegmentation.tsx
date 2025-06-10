import React, { useContext, useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { RenameHierarchyModal } from './RenameHierarchyModal';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';

const GroupSegmentation = (props) => {
  const {
    nodeData,
    onAddGroups,
    groupsData,
    onExpand,
    hirarchyName,
    editGroupName,
  } = props;
  const theme2: any = useTheme();
  const { fonts, fontSize } = theme2;
  const [isOpen, setIsOpen] = useState(true);
  const [openEditModal, setOpenEditModal] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getPath = (item) => {
    let arr = [];
    let obj = groupsData.get(`${item}`);
    if (obj) {
      let ele = item;
      do {
        arr.push(ele);
        ele = obj.parentGroupId;
        obj = groupsData.get(`${ele}`);
      } while (!_.isUndefined(obj));
    }
    arr.reverse();
    return arr;
  };

  const [path, setPath] = useState([]);
  const renderEditButton = (item) => {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            setOpenEditModal(true);
            setPath(getPath(item));
          }}
          style={styles.editButton}
        >
          <Text
            style={[styles.editButtonText, { color: theme.text.secondary }]}
          >
            EDIT
          </Text>
        </TouchableOpacity>
        {openEditModal && (
          <RenameHierarchyModal
            openDialog={openEditModal}
            closeDialog={() => setOpenEditModal(false)}
            hirarchyName={hirarchyName}
            levels={path}
            editName={editGroupName}
            groupsData={groupsData}
            nodeName={nodeData.name}
          />
        )}
      </>
    );
  };

  const renderIcon = (bool, item = '') => {
    if (bool) {
      return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {!_.isEmpty(item) &&
            groupsData.get(`${item}`).isEditable &&
            renderEditButton(item)}
          <Icon
            type="feather"
            name="minus"
            size={26}
            color={theme.text.primary}
            style={{ alignSelf: 'center' }}
          />
        </View>
      );
    } else {
      return (
        <Icon
          type="ionicon"
          name="add-outline"
          size={26}
          color={theme.text.primary}
          style={{ alignSelf: 'center' }}
        />
      );
    }
  };

  //@ts-ignore
  const renderButton = (data, parentGroupId) => {
    if (!_.isEmpty(data)) {
      return (
        <TouchableOpacity
          onPress={() => onAddGroups(data, parentGroupId)}
          style={styles.button}
          disabled={openEditModal}
        >
          <Icon
            type="ionicon"
            name="add"
            color={theme.text.primary}
            size={18}
            style={styles.addIcon}
          />
          <Text
            style={[
              fonts.semiBold,
              fontSize.p0,
              {
                color: theme.text.primary,
                textTransform: 'uppercase',
                letterSpacing: 1.2,
              },
            ]}
          >
            Add {data?.name}
          </Text>
        </TouchableOpacity>
      );
    }
  };

  const renderView = (nodeData, groupsArray, id = undefined) => {
    if (!nodeData.dimension) {
      return (
        <View
          style={{
            margin: 15,
          }}
        >
          {!_.isEmpty(groupsArray)
            ? //@ts-ignore
              groupsArray.map((item, index) => {
                if (
                  groupsData.get(`${item}`).parentGroupId === id ||
                  (nodeData.level === 1 && isOpen)
                ) {
                  return (
                    <View key={index} style={styles.lastNodeContainer}>
                      <Text
                        style={[
                          styles.textStyle,
                          { color: theme.text.primary },
                        ]}
                      >
                        {groupsData.get(`${item}`).name}
                      </Text>
                      {renderEditButton(item)}
                    </View>
                  );
                }
              })
            : null}
          {isOpen && renderButton(nodeData, id)}
        </View>
      );
    } else {
      return (
        <View>
          {isOpen && groupsArray ? (
            <View
              style={{
                marginHorizontal: 15,
                marginBottom: 10,
                borderRadius: 4,
              }}
            >
              {groupsArray.map((item, index) => {
                let childArray = Array.from(groupsData.values()).filter(
                  (i: any) => {
                    return i?.parentGroupId === item;
                  }
                );
                let childGroup = childArray.map((item: any) => {
                  return item.id;
                });
                return (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#6C46A826',
                      marginVertical: 13,
                      borderRadius: 6,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => onExpand(item)}
                      style={styles.nodeContainer}
                      disabled={openEditModal}
                    >
                      <Text
                        style={[
                          styles.textStyle,
                          {
                            color: groupsData.get(`${item}`).isOpen
                              ? '#9295a5'
                              : theme.text.primary,
                          },
                        ]}
                      >
                        {`${groupsData.get(`${item}`).name}`}
                      </Text>
                      {renderIcon(groupsData.get(`${item}`).isOpen, item)}
                    </TouchableOpacity>
                    {groupsData.get(`${item}`).isOpen &&
                      nodeData?.dimension &&
                      renderView(nodeData.dimension, childGroup, item)}
                  </View>
                );
              })}
            </View>
          ) : null}
          {isOpen && renderButton(nodeData, id)}
        </View>
      );
    }
  };

  return (
    <View style={{ backgroundColor: '#6C46A826', borderRadius: 6 }}>
      <TouchableOpacity
        onPress={() => setIsOpen(!isOpen)}
        style={styles.nodeContainer}
        disabled={openEditModal}
      >
        <Text
          style={{
            color: isOpen ? '#9295a5' : theme.text.primary,
            paddingVertical: 18,
          }}
        >
          {nodeData.name}
        </Text>
        {renderIcon(isOpen)}
      </TouchableOpacity>
      {renderView(nodeData, nodeData?.groups ?? [])}
    </View>
  );
};

const styles = EStyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#6c46a8',
    height: '40rem',
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'dashed',
    marginHorizontal: 15,
    marginVertical: 15,
    flexDirection: 'row',
  },
  textStyle: {
    paddingStart: '13rem',
    paddingVertical: '16rem',
  },
  addIcon: {
    fontSize: '18rem',
    paddingHorizontal: '2rem',
  },
  nodeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  editButton: {
    backgroundColor: '#9295A526',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: '5%',
  },
  editButtonText: {
    color: '#9295A5',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    fontSize: 12,
    letterSpacing: 1.2,
  },
  lastNodeContainer: {
    backgroundColor: '#6C46A826',
    margin: 13,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default GroupSegmentation;
