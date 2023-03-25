import React, { Component } from 'react';
import { View, Animated, TextInput, Platform, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-utilities';

const isWebPlatform = isWeb();
export class FloatingTextInput extends Component {
  constructor(props) {
    super(props);
    //@ts-ignore
    const { value } = this.props;
    //@ts-ignore
    this.position = new Animated.Value(
      //@ts-ignore
      value || this.props.isMobileNumber ? 1 : 0
    );
    this.state = {
      //@ts-ignore
      isFieldActive: this.props.isMobileNumber ? true : false,
      isOptionsVisible: false,
      inputString: '',
    };
  }

  //@ts-ignore
  componentDidMount() {
    //@ts-ignore
    if (this.props.type === 'select') {
      this._handleSelectFocus();
    }
  }

  //@ts-ignore
  componentDidUpdate(prevProps) {
    //@ts-ignore
    if (this.props.value !== prevProps.value && !prevProps.value) {
      this._handleFocus();
    }
  }

  _handleFocus = () => {
    //@ts-ignore
    if (!this.state.isFieldActive) {
      this.setState({ isFieldActive: true });
      //@ts-ignore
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
      //@ts-ignore
      this.state.isFieldActive &&
      //@ts-ignore
      !this.props.value &&
      //@ts-ignore
      !this.props.isMobileNumber
    ) {
      this.setState({ isFieldActive: false });
      //@ts-ignore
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
    //@ts-ignore
    const { onChangeText } = this.props;
    onChangeText(updatedValue);
  };

  _onChangeSelectText = (updatedValue) => {
    this._onChangeText(updatedValue);
    this.setState({ inputString: updatedValue });
  };

  _returnAnimatedTitleStyles = () => {
    //@ts-ignore
    const { isFieldActive } = this.state;
    const {
      //@ts-ignore
      titleActiveColor,
      //@ts-ignore
      titleInactiveColor,
      //@ts-ignore
      titleActiveSize,
      //@ts-ignore
      titleInActiveSize,
    } = this.props;

    if (isWeb()) {
      return {
        //@ts-ignore
        top: this.position.interpolate({
          inputRange: [0, 1],
          outputRange: [24, 10],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
      };
    } else {
      return {
        //@ts-ignore
        top: this.position.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 7],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
      };
    }
  };

  //@ts-ignore
  render() {
    const {
      //@ts-ignore
      type = 'text',
      //@ts-ignore
      isLableShow = true,
      //@ts-ignore
      options = [],
      //@ts-ignore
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
      //@ts-ignore
      <View style={[Styles.container, this.props.containerStyle]}>
        {isLableShow && (
          <Animated.Text
            style={[
              Styles.titleStyles,
              this._returnAnimatedTitleStyles(),
              //@ts-ignore
              this.props.placeholderTextstyle,
            ]}
          >
            {
              //@ts-ignore
              this.props.title
            }
          </Animated.Text>
        )}
        <View style={{ flex: 1, flexDirection: 'row' }}>
          {type === 'text' &&
            //@ts-ignore
            (this.props.isMobileNumber ? (
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                }}
              >
                <Text
                  style={[
                    Styles.textInputlabel,
                    //@ts-ignore
                    this.props.textInputStyles,
                    {
                      width: '15%',
                      textAlignVertical: 'center',
                      textAlign: 'center',
                      paddingTop: isWeb() ? 7 : 3,
                    },
                  ]}
                >
                  {`${
                    //@ts-ignore
                    this.props.countryCode.startsWith(0)
                      ? //@ts-ignore
                        `+${this.props.countryCode.slice(1)}`
                      : //@ts-ignore
                        `${this.props.countryCode}`
                  }`}
                </Text>
                <TextInput
                  disabled={disabled}
                  //@ts-ignore
                  value={this.props.value}
                  style={[
                    Styles.textInput,
                    //@ts-ignore
                    this.props.textInputStyles,
                    { width: '85%', paddingLeft: 0 },
                  ]}
                  underlineColorAndroid="transparent"
                  onFocus={this._handleFocus}
                  onBlur={this._handleBlur}
                  onChangeText={this._onChangeText}
                  //@ts-ignore
                  keyboardType={this.props.keyboardType}
                  //@ts-ignore
                  editable={this.props?.editable}
                  //@ts-ignore
                  {...this.props.otherTextInputProps}
                />
              </View>
            ) : (
              <TextInput
                //@ts-ignore
                maxLength={this.props.maxLength}
                disabled={disabled}
                //@ts-ignore
                value={this.props.value}
                //@ts-ignore
                style={[Styles.textInput, this.props.textInputStyles]}
                underlineColorAndroid="transparent"
                onFocus={this._handleFocus}
                onBlur={this._handleBlur}
                onChangeText={this._onChangeText}
                //@ts-ignore
                keyboardType={this.props.keyboardType}
                //@ts-ignore
                editable={this.props?.editable}
                //@ts-ignore
                {...this.props.otherTextInputProps}
              />
            ))}
          {type === 'select' && (
            <>
              <Picker
                mode="dropdown"
                //@ts-ignore
                selectedValue={this.props.value}
                // itemStyle={{ fontSize:28 }}
                style={[
                  Styles.textInput,
                  //@ts-ignore
                  this.props.textInputStyles,
                  selectInputStyle,
                ]}
                dropdownIconColor="#ffffff"
                onValueChange={this._onChangeSelectText}
              >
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
          {
            //@ts-ignore
            !!this.props.isDeleteIconVisible && (
              <Icon
                type="entypo"
                name="circle-with-cross                "
                //@ts-ignore
                onPress={this.props.onDelete}
                color={'#34353e'}
                size={30}
                //@ts-ignore
                style={this.props.deleteInputButtn ?? Styles.icon}
              />
            )
          }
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
