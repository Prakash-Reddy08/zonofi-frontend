import React from 'react';
import { Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
import { IMessage, utils } from 'react-native-gifted-chat';
import _ from 'lodash';
import { useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/shared';

interface DayProps {
  currentMessage: IMessage;
  nextMessage: IMessage;
  inverted: boolean;
  previousMessage: IMessage;
}

export const Day: React.FC<DayProps> = ({
  currentMessage,
  nextMessage,
  previousMessage,
  inverted,
}) => {
  const theme = useTheme() as any;
  const { fonts, fontSize } = theme;

  const fontStyle = isWeb() ? fonts.regular : fonts.semiBold;

  dateFormat = 'MMMM D[,] YYYY';
  const date = moment().isSame(currentMessage.createdAt, 'day')
    ? 'Today'
    : moment(currentMessage?.createdAt).format(dateFormat);
  const condition = () => {
    return (
      !_.isEmpty(currentMessage) &&
      !utils.isSameDay(currentMessage, inverted ? previousMessage : nextMessage)
    );
  };

  return (
    <View>
      {condition() && (
        <View style={styles.container}>
          <View>
            <Text style={[fontStyle, fontSize.p0, styles.textStyles]}>
              {date}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#34353e',
    paddingHorizontal: '6rem',
    paddingVertical: '3rem',
    borderRadius: '4rem',
    marginVertical: '15rem',
  },
  divider: {
    backgroundColor: '#292933',
    flex: 1,
    height: 2,
    marginHorizontal: '10rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyles: {
    color: '#fff',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
