import React, { useState } from 'react';
import {
  View,
  StatusBar,
  TouchableOpacity,
  Text,
  Pressable,
} from 'react-native';
import { Appbar, useTheme, Button, Menu } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const Header = (props) => {
  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;
  const [visible, setVisible] = useState(false);
  const navigation = useNavigation();

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View>
      <StatusBar backgroundColor={'#21222b'} />
      <Appbar.Header style={{ backgroundColor: '#21222b', height: 70 }}>
        <TouchableOpacity disabled={!props.haveBackButton}>
          {props.text === 'Imports' ? (
            props.haveBackButton ? (
              <Pressable onPress={goBack}>
                <Icon
                  type="ionicon"
                  name="chevron-back"
                  color={colors.white}
                  size={28}
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                />
              </Pressable>
            ) : (
              <Icon
                type="ionicon"
                name="download-outline"
                color="#9295a5"
                size={28}
                style={{
                  alignSelf: 'center',
                  justifyContent: 'center',
                  marginLeft: 22,
                }}
              />
            )
          ) : (
            <Icon
              type="feather"
              name="file-text"
              size={28}
              color={colors.white}
              style={{
                alignSelf: 'center',
                justifyContent: 'center',
                marginLeft: 22,
              }}
            />
          )}
        </TouchableOpacity>
        <Appbar.Content
          title={props.text}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h4,
            { color: colors.white, marginLeft: -9 },
          ]}
        />
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginEnd: 30 }}
        >
          <TouchableOpacity
            onPress={props.onRefresh}
            style={{
              width: 94,
              height: 34,
              backgroundColor: '#34353e',
              borderRadius: 4,
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: 15,
              flexDirection: 'row',
            }}
          >
            <Icon type="feather" name="refresh-cw" size={16} color="white" />
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: colors.white, paddingLeft: 5 },
              ]}
            >
              Refresh
            </Text>
          </TouchableOpacity>
          {props.text !== 'Imports' && (
            <TouchableOpacity>
              <Menu
                style={{ marginTop: '2.29rem', width: '9.2rem' }}
                visible={visible}
                onDismiss={() => setVisible(false)}
                anchor={
                  <LinearGradient
                    colors={['#00aa70', '#49cca0']}
                    start={{ y: 0.0, x: 0.0 }}
                    end={{ y: 0.0, x: 1.0 }}
                    style={styles.linearGradient}
                  >
                    <Button
                      onPress={() => {
                        setVisible(true);
                        //props.downloadInvoiceFiles();
                      }}
                      uppercase={false}
                      style={[styles.buttonStyle]}
                    >
                      <Icon
                        type="ionicon"
                        name="md-download-outline"
                        size={18}
                        color="white"
                      />
                      <Text
                        style={[
                          fonts.semiBold,
                          fontSize.p0,
                          { color: colors.white, letterSpacing: 0 },
                        ]}
                      >
                        Download in bulk
                      </Text>
                    </Button>
                  </LinearGradient>
                }
              >
                <TouchableOpacity>
                  <Menu.Item
                    titleStyle={{ fontSize: 14 }}
                    onPress={() => {
                      setVisible(false);
                      props.downloadInvoiceFiles('application/xlsx');
                    }}
                    title="Download as Excel"
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Menu.Item
                    titleStyle={{ fontSize: 14 }}
                    onPress={() => {
                      setVisible(false);
                      props.downloadInvoiceFiles('text/csv');
                    }}
                    title="Download as CSV"
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Menu.Item
                    titleStyle={{ fontSize: 14 }}
                    onPress={() => {
                      setVisible(false);
                      props.downloadInvoiceFiles('application/json');
                    }}
                    title="Download as JSON"
                  />
                </TouchableOpacity>
              </Menu>
            </TouchableOpacity>
          )}
        </View>
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '6rem',
    justifyContent: 'center',
    height: 34,
    alignItems: 'center',
    // position: 'absolute',
    // right: 60,
    // alignSelf: 'center',
  },
  buttonStyle: {
    height: 34,
    borderRadius: '6rem',
    width: 148,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
