import React from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

const ThreadAvtar = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  return (
    <View style={styles.headerView}>
      <View>
        <View></View>
      </View>
      {props.showLoadEarlier && (
        <TouchableOpacity
          onPress={() => props.loadEarlierMessages()}
          style={styles.loadView}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              {
                //@ts-ignore
                color: colors.white,
                justifyContent: 'center',
                alignItems: 'center',
                paddingRight: 5,
              },
            ]}
          >
            {props.isLoadingEarlier ? 'Loading' : 'Load earlier messages'}
          </Text>
          {props.isLoadingEarlier && (
            <ActivityIndicator size="small" color="#fff" />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  headerView: {
    paddingHorizontal: '25rem',
  },
  imageStyle: {
    width: '66rem',
    height: '66rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '33rem',
    marginTop: '10rem',
  },
  imageStyle2: {
    width: '66rem',
    height: '66rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '33rem',
    marginTop: '10rem',
    position: 'relative',
    top: -50,
    left: 20,
  },

  imageTextStyle: {
    fontSize: '30rem',
  },
  loadView: {
    height: '30rem',
    padding: '10rem',
    backgroundColor: '#21222b',
    alignSelf: 'center',
    borderRadius: '20rem',
    marginVertical: '15rem',
    paddingHorizontal: '20rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default ThreadAvtar;
