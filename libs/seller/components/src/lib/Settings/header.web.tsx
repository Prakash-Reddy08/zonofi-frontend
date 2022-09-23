import React from 'react';
import { Text, View } from 'react-native';
//todo
import { Ionicons } from '@expo/vector-icons';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

export default (props: any) => {
  const theme = useTheme() as any;
  const { fonts } = theme;

  return (
    <View style={styles.wrapper}>
      <Icon
        type="ionicon"
        name="settings-sharp"
        size={32}
        color="#fff"
        style={styles.headerIcon}
      />
      <Text style={[styles.headerTitle, fonts.regular]}>Preferences</Text>
      {/* {isSaveActive && (
        <LinearGradient
          colors={['#34353e', '#34353e']}
          start={{y: 0.0, x: 0.}}
          end={{y: 0.0, x: 1.0}}
          style={styles.linearGradientCancel}>
          <Button
            uppercase={false}
            style={[styles.button]}
            disabled={false}
            onPress={onCancelClick}
          >
            <Text style={[styles.headerCancelButton, fonts.semiBold]}>
              Cancel
            </Text>
          </Button>
        </LinearGradient>
      )}
      <LinearGradient
        colors={saveButtonGradient}
        start={{y: 0.0, x: 0.0}}
        end={{y: 0.0, x: 1.0}}
        style={[styles.linearGradient, saveButtonMarginLeftStyle]}>
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={onSaveClick}
        >
          <Text style={[styles.headerSaveButton, fonts.semiBold, {color: saveButtonfontColor}]}>
            Save Changes
          </Text>
        </Button>
      </LinearGradient> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    height: 70,
    backgroundColor: '#21222b',
    // flex: 1,
    flexDirection: 'row',
  },
  headerIcon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  headerTitle: {
    color: '#fff',
    alignSelf: 'center',
    marginLeft: 8,
    fontSize: 20,
  },
  headerCancelButton: {
    alignSelf: 'center',
    fontSize: 12,
    color: '#ffffff',
    letterSpacing: 0,
  },
  headerSaveButton: {
    alignSelf: 'center',
    fontSize: 12,
    letterSpacing: 0,
  },
  button: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '3rem',
    marginBottom: '3rem',
  },
  linearGradient: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight: 40,
  },
  linearGradientCancel: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 12,
  },
});
