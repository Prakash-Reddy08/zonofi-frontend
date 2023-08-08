import React from 'react';
import { Text, View, ActivityIndicator } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';

interface Props {
  isLoading: boolean;
  title: string;
  description: string;
  onClick: () => void;
}

const SuccessScreen = (props: Props) => {
  const { isLoading, title, description, onClick } = props;

  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <View
            style={[styles.circleView, { backgroundColor: colors.buttonColor }]}
          >
            <Icon
              name="check"
              type="feather"
              size={50}
              style={{
                color: colors.white,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </View>
        )}

        <Text
          style={[
            fontSize.h4,
            fonts.bold,
            { color: colors.blue, lineHeight: 30 },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            fontSize.p1,
            fonts.regular,
            styles.textStyle,
            { color: colors.white },
          ]}
        >
          {description}
        </Text>
        {!isLoading && (
          <Button
            uppercase={false}
            style={[
              styles.buttonStyle,
              {
                backgroundColor: colors.buttonColor,
              },
            ]}
            onPress={onClick}
          >
            <Text
              style={[
                styles.buttonText,
                fonts.bold,
                fontSize.h3,
                { color: colors.bgColor1, letterSpacing: 0 },
              ]}
            >
              Visit your Workspace
            </Text>
          </Button>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleView: {
    width: '84rem',
    height: '84rem',
    borderRadius: '42rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10rem',
  },
  textStyle: {
    textAlign: 'center',
    marginTop: '24rem',
    width: '280rem',
    lineHeight: '20rem',
  },
  buttonText: {
    marginLeft: 7,
    // lineHeight: 23,
  },
  buttonStyle: {
    width: '386rem',
    alignItems: 'center',
    height: '50rem',
    justifyContent: 'center',
    borderRadius: '6rem',
    flexDirection: 'row',
    marginTop: '60rem',
  },
});

export default SuccessScreen;
