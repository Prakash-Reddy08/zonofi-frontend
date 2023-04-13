import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

interface InputItem {
  name: string;
  id: string;
}

interface PopSelectorProps {
  listInputItem: InputItem[];
  title: string;
  removePopSelector: () => void;
  removePopItem: (x: string) => void;
}
export const PopSelector: React.FC<PopSelectorProps> = ({
  listInputItem,
  title,
  removePopSelector,
  removePopItem,
}) => {
  const [hover, setHover] = useState('');
  const [modal, setModal] = useState(false);

  return (
    <View>
      <TouchableOpacity onPress={() => setModal(!modal)}>
        <View>
          {listInputItem?.length > 0 && (
            <View style={styles.filterContainer}>
              <View
                style={[
                  styles.circle,
                  {
                    backgroundColor: colors.jade.color,
                  },
                ]}
              >
                <Text style={styles.regularText}>{_.size(listInputItem)}</Text>
              </View>
              <Text style={styles.regularText}>{title}</Text>
              <div
                onMouseEnter={() => setHover(title)}
                onMouseLeave={() => setHover('')}
              >
                <TouchableOpacity
                  style={[
                    styles.circle,
                    {
                      backgroundColor: colors.manatee.color,
                    },
                  ]}
                >
                  <Icon
                    type="entypo"
                    name="cross"
                    onPress={() => {
                      removePopSelector();
                    }}
                    size={15}
                    color={
                      hover === title ? colors.onyx.color : colors.white.color
                    }
                  />
                </TouchableOpacity>
              </div>
            </View>
          )}
        </View>
      </TouchableOpacity>
      {modal && (
        <View style={styles.container2}>
          {listInputItem.map((item) => (
            <View style={styles.filterContainer}>
              <Text style={styles.regularText}>{item.name}</Text>
              <div
                onMouseEnter={() => setHover(item.name)}
                onMouseLeave={() => setHover('')}
              >
                <TouchableOpacity
                  style={[
                    styles.circle,
                    {
                      backgroundColor: colors.manatee.color,
                    },
                  ]}
                >
                  <Icon
                    type="entypo"
                    name="cross"
                    onPress={() => {
                      removePopItem(item.id);
                    }}
                    size={15}
                    color={
                      hover === item.name
                        ? colors.onyx.color
                        : colors.white.color
                    }
                  />
                </TouchableOpacity>
              </div>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.color,
    paddingVertical: 10,
    paddingHorizontal: 30,
    width: 140,
    paddingLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
    lineHeight: 20,
  },
  filterContainer: {
    backgroundColor: colors.onyx.color,
    borderColor: colors.outerSpace.color,
    padding: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 4,
    marginLeft: '1.3%',
    bordeRadius: 5,
    minWidth: 140,
  },
  container2: {
    position: 'absolute',
    marginTop: 40,
    zIndex: 300,
  },
  circle: {
    marginHorizontal: 5,
    height: 20,
    width: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PopSelector;
