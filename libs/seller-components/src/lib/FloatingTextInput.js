import React, { Component } from 'react';
import { View, Animated, TextInput, Platform, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Picker } from '@react-native-picker/picker';
import { Entypo } from '@expo/vector-icons';

import { isWeb } from '../../Common/Utils/config';

const isWebPlatform = isWeb();
export class FloatingTextInput extends Component {
  constructor(props) {
    super(props);
    const { value } = this.props;
    this.position = new Animated.Value(
      value || this.props.isMobileNumber ? 1 : 0,
    );
    this.state = {
      isFieldActive: this.props.isMobileNumber ? true : false,
      isOptionsVisible: false,
      inputString: '',
    };
  }

  componentDidMount() {
    if (this.props.type === 'select') {
      this._handleSelectFocus();
    }
  }

  componentDidUpdate(prevProps) {
    if (this.props.value !== prevProps.value && !prevProps.value) {
      this._handleFocus();
    }
  }

  _handleFocus = () => {
    if (!this.state.isFieldActive) {
      this.setState({ isFieldActive: true });
      Animated.timing(this.position, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  _handleSelectFocus = () => {
    this._handleFocus();
    this.setState({ isOptionsVisible: true });
  };

  _handleBlur = () => {
    if (
      this.state.isFieldActive &&
      !this.props.value &&
      !this.props.isMobileNumber
    ) {
      this.setState({ isFieldActive: false });
      Animated.timing(this.position, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  _handleSelectBlur = () => {
    this._handleBlur();
    // setTimeout(() => this.setState({isOptionsVisible: false}), 100);
  };

  _onChangeText = (updatedValue) => {
    console.log('i767i687', updatedValue);
    const { onChangeText } = this.props;
    onChangeText(updatedValue);
  };

  _onChangeSelectText = (updatedValue) => {
    this._onChangeText(updatedValue);
    this.setState({ inputString: updatedValue });
  };

  _returnAnimatedTitleStyles = () => {
    const { isFieldActive } = this.state;
    const {
      titleActiveColor,
      titleInactiveColor,
      titleActiveSize,
      titleInActiveSize,
    } = this.props;

    if (isWeb()) {
      return {
        top: this.position.interpolate({
          inputRange: [0, 1],
          outputRange: [24, 10],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
      };
    } else {
      return {
        top: this.position.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 7],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
      };
    }
  };

  render() {
    const {
      type = 'text',
      isLableShow = true,
      options = [],
      disabled = false,
    } = this.props;

    const selectInputStyle = isWebPlatform
      ? {
          backgroundColor: 'transparent',
          borderWidth: 0,
          marginLeft: -5,
        }
      : {
          marginLeft: 5,
        };
    return (
      <View style={[Styles.container, this.props.containerStyle]}>
        {isLableShow && (
          <Animated.Text
            style={[
              Styles.titleStyles,
              this._returnAnimatedTitleStyles(),
              this.props.placeholderTextstyle,
            ]}>
            {this.props.title}
          </Animated.Text>
        )}
        <View style={{ flex: 1, flexDirection: 'row' }}>
          {type === 'text' &&
            (this.props.isMobileNumber ? (
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                }}>
                <Text
                  style={[
                    Styles.textInputlabel,
                    this.props.textInputStyles,
                    {
                      width: '15%',
                      textAlignVertical: 'center',
                      textAlign: 'center',
                      paddingTop: isWeb() ? 7 : 3,
                    },
                  ]}>
                  {`${
                    this.props.countryCode.startsWith(0)
                      ? `+${this.props.countryCode.slice(1)}`
                      : `${this.props.countryCode}`
                  }`}
                </Text>
                <TextInput
                  disabled={disabled}
                  value={this.props.value}
                  style={[
                    Styles.textInput,
                    this.props.textInputStyles,
                    { width: '85%', paddingLeft: 0 },
                  ]}
                  underlineColorAndroid="transparent"
                  onFocus={this._handleFocus}
                  onBlur={this._handleBlur}
                  onChangeText={this._onChangeText}
                  keyboardType={this.props.keyboardType}
                  editable={this.props?.editable}
                  {...this.props.otherTextInputProps}
                />
              </View>
            ) : (
              <TextInput
                maxLength={this.props.maxLength}
                disabled={disabled}
                value={this.props.value}
                style={[Styles.textInput, this.props.textInputStyles]}
                underlineColorAndroid="transparent"
                onFocus={this._handleFocus}
                onBlur={this._handleBlur}
                onChangeText={this._onChangeText}
                keyboardType={this.props.keyboardType}
                editable={this.props?.editable}
                {...this.props.otherTextInputProps}
              />
            ))}
          {type === 'select' && (
            <>
              <Picker
                mode="dropdown"
                selectedValue={this.props.value}
                // itemStyle={{ fontSize:28 }}
                style={[
                  Styles.textInput,
                  this.props.textInputStyles,
                  selectInputStyle,
                ]}
                dropdownIconColor="#ffffff"
                onValueChange={this._onChangeSelectText}>
                {options.map((o, index) => (
                  <Picker.Item
                    color="#fff"
                    key={index}
                    // style={Styles.options}
                    label={o}
                    value={o}
                  />
                ))}
              </Picker>
            </>
          )}
          {!!this.props.isDeleteIconVisible && (
            <Entypo
              onPress={this.props.onDelete}
              name="circle-with-cross"
              color={'#34353e'}
              size={30}
              style={this.props.deleteInputButtn ?? Styles.icon}
            />
          )}
        </View>
      </View>
    );
  }
}

const Styles = EStyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 3,
    borderStyle: 'solid',
    borderWidth: 0.5,
    // height: 50,
    marginVertical: 4,
  },
  textInput: {
    fontSize: 15,
    // marginTop: 5,
    marginTop: Platform.select({
      android: '-2rem',
      web: '-14rem',
    }),
    paddingTop: Platform.select({
      ios: '0rem',
      android: '5rem',
      web: '15rem',
    }),
    fontFamily: 'Avenir-Medium',
    color: 'black',
    width: '100%',
  },
  textInputLabel: {
    fontSize: 15,
    // marginTop: 5,
    marginTop: Platform.select({
      android: '-2rem',
      // web: '-5rem',
    }),
    paddingTop: Platform.select({
      ios: '0rem',
      android: '5rem',
      web: '10rem',
    }),
    fontFamily: 'Avenir-Medium',
    color: 'black',
    width: '100%',
    backgroundColor: 'red',
  },
  titleStyles: {
    position: 'absolute',
    fontFamily: 'Avenir-Medium',
    left: 3,
    fontSize: '14rem',
    paddingLeft: '11rem',
  },
  icon: {
    marginLeft: 'auto',
    marginRight: 10,
    top: Platform.select({
      // ios: '0rem',
      android: -1,
      web: -3,
    }),
    marginBottom: 5,
  },
  options: {
    marginLeft: 10,
    marginTop: 5,
    marginBottom: 5,
    color: '#000',
    fontSize: 16,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
  },
});
