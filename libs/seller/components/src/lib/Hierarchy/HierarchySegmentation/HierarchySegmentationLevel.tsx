import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import HierarchyTextInput from './HierarchyTextInput';
import { ThemeContext } from '@zonofi/shared';
const HierarchySegmentationLevel = ({
  node,
  onAddSubLevel,
  showTextInput,
  text,
  setText,
  onEnter,
  onEdit,
  setEditText,
  onModifyText,
  editText,
  onSelectLevel,
  entities,
}) => {
  const theme2 = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  let bgColor =
    node.level === 1 ? '#1f1b2a' : node.level === 2 ? '#281f3a' : '#30244a';
  const renderInput = (data) => {
    return (
      <HierarchyTextInput
        text={data.name}
        setText={setEditText}
        onModifyText={onModifyText}
        level={data.level}
        data={data}
        isModify={true}
      />
    );
  };
  const renderView = () => {
    if (!node.dimension) {
      let data = entities.get(`${node.entitiesClub[0]}`);
      return (
        <View
          style={{
            width: '100%',
            paddingTop: 18,
            backgroundColor: theme.enableEdit
              ? bgColor
              : theme.linearGradient.secondary,
            borderRadius: 6,
            paddingBottom: entities.size === 7 ? 18 : 0,
          }}
        >
          {data?.isEditable ? (
            <View>{renderInput(data)}</View>
          ) : (
            <TouchableOpacity
              style={{ flexDirection: 'row', paddingLeft: 14 }}
              onPress={() => onSelectLevel(data)}
            >
              {node.entitiesClub.map((item, index) => {
                return (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingLeft: 5,
                    }}
                  >
                    <Text
                      style={[
                        fontSize.p1,
                        fonts.regular,
                        {
                          color: theme.text.primary,
                          // paddingVertical: 18,
                        },
                      ]}
                    >
                      {entities.get(`${item}`).name}
                    </Text>
                    {node.entitiesClub.length > 1 &&
                      node.entitiesClub.length - 1 !== index && (
                        <Text
                          style={{
                            color: theme.text.primary,
                            paddingLeft: 5,
                          }}
                        >
                          {'>'}
                        </Text>
                      )}
                  </View>
                );
              })}
              {data.isFocused && (
                <TouchableOpacity
                  style={styles.editIcon}
                  onPress={() => onEdit(data)}
                >
                  <Icon
                    type="evilicon"
                    name="pencil"
                    size={20}
                    color={theme.text.primary}
                    style={{ alignItems: 'center', justifyContent: 'center' }}
                  />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          )}
          {showTextInput ? (
            <View
              style={
                entities.size < 3 && [
                  styles.innerView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#2f2248'
                      : theme.linearGradient.secondary,
                  },
                ]
              }
            >
              <HierarchyTextInput
                text={text}
                setText={setText}
                onEnter={onEnter}
                level={data.level + 1}
              />
            </View>
          ) : null}
          {entities.size < 7 && !showTextInput && !data?.isEditable && (
            <TouchableOpacity
              onPress={onAddSubLevel}
              style={[
                styles.button,
                {
                  marginTop: 18,
                  marginBottom: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}
            >
              <Icon
                type="ionicon"
                name="add"
                color="#6c46a8"
                style={styles.addIcon}
              />
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p0,
                  {
                    color: theme.text.primary,
                    textTransform: 'uppercase',
                    letterSpacing: 1.2,
                  },
                ]}
              >
                Add new sub level
              </Text>
            </TouchableOpacity>
          )}
        </View>
      );
    } else {
      let data = entities.get(`${node.entitiesClub[0]}`);
      return (
        <View style={{ backgroundColor: bgColor, borderRadius: 6 }}>
          {!node.isEditable ? (
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => {
                let obj = {
                  name: node.name,
                  level: node.level,
                  isFocused: node.isFocused,
                  isEditable: node.isEditable,
                  entitiesClub: node.entitiesClub,
                };
                onSelectLevel(obj);
              }}
            >
              <View style={{ paddingLeft: 14, flexDirection: 'row' }}>
                {node.entitiesClub.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingLeft: 5,
                      }}
                    >
                      <Text
                        style={[
                          fontSize.p1,
                          fonts.regular,
                          {
                            color: theme.text.primary,
                            paddingVertical: 18,
                          },
                        ]}
                      >
                        {entities.get(`${item}`).name}
                      </Text>
                      {node.entitiesClub.length > 1 &&
                        node.entitiesClub.length - 1 !== index && (
                          <Text
                            style={{
                              color: theme.text.primary,
                              paddingLeft: 5,
                            }}
                          >
                            {'>'}
                          </Text>
                        )}
                    </View>
                  );
                })}
              </View>
              {node.isFocused && (
                <TouchableOpacity
                  style={styles.editIcon}
                  onPress={() => {
                    let obj = {
                      name: node.name,
                      level: node.level,
                      isFocused: node.isFocused,
                      isEditable: node.isEditable,
                      entitiesClub: node.entitiesClub,
                    };
                    onEdit(obj);
                  }}
                >
                  <Icon
                    type="evilicon"
                    name="pencil"
                    size={20}
                    color={theme.text.primary}
                    style={{ alignItems: 'center', justifyContent: 'center' }}
                  />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ) : (
            <View>{renderInput(data)}</View>
          )}
          <View
            style={{
              marginHorizontal: 15,
              marginBottom: 10,
              // backgroundColor: bgColor,
              borderRadius: 4,
            }}
          >
            <HierarchySegmentationLevel
              node={node.dimension}
              onAddSubLevel={onAddSubLevel}
              showTextInput={showTextInput}
              text={text}
              setText={setText}
              onEnter={onEnter}
              onEdit={onEdit}
              onSelectLevel={onSelectLevel}
              entities={entities}
              setEditText={setEditText}
              editText={editText}
              onModifyText={onModifyText}
            />
          </View>
        </View>
      );
    }
  };
  return <View>{renderView()}</View>;
};
const styles = EStyleSheet.create({
  innerView: {
    // width: '330rem',
    // height: '150rem',
    // backgroundColor: '#2f2248',
    borderRadius: '6rem',
    // alignSelf: 'center',
    margin: '15rem',
    // marginTop: 15,
    justifyContent: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#6c46a8',
    // width: '282rem',
    height: '40rem',
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'dashed',
    marginHorizontal: 15,
    // alignSelf: 'center',
    // margin: '14rem',
  },
  editIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#332b46',
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '18rem',
    paddingTop: '2rem',
    paddingRight: '2rem',
  },
});
export default HierarchySegmentationLevel;
