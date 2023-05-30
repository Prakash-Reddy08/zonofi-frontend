import React, { useContext } from 'react';
import { SVGS } from '../Assets';
import { Text, TouchableOpacity, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { ProgressBar } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';

interface UploadProgressBarProps {
  progress: number;
  onClick: any;
}

const UploadProgressBar = (props: UploadProgressBarProps) => {
  const { progress, onClick } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.uploadProgressBar}>
      <TouchableOpacity style={styles.metaDataTouchable} onPress={onClick}>
        <View style={styles.metaData}>
          <View
            style={{
              height: 24,
              width: 24,
            }}
          >
            <img src={SVGS.FileUploadSVG} />
          </View>
          <Text
            style={[
              styles.uploadText,
              { font: 'normal normal normal 12px/15px Fira Sans' },
              {
                color: theme.text.primary,
              },
            ]}
          >
            Uploading
          </Text>
        </View>
        <ProgressBar
          progress={progress / 100}
          color="#64E6BA"
          style={styles.progressBar}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = EStyleSheet.create({
  uploadProgressBar: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  metaDataTouchable: {
    width: 97,
    height: 34,
    backgroundColor: '#34353e',
    borderRadius: 6,
    marginHorizontal: 15,
  },
  metaData: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  uploadText: {
    paddingLeft: 5,
  },
  progressBar: {
    borderRadius: 4,
  },
});
export default UploadProgressBar;
