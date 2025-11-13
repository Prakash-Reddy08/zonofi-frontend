import { useMemo, useRef, useState } from 'react';
import { View, StyleSheet, Animated, ActivityIndicator } from 'react-native';
import { isEmpty } from 'lodash';
import Svg, { Rect } from 'react-native-svg';
import Sound from 'react-native-sound';
import { FileParams, theme } from '@zonofi/common';
import { TouchableEvent } from '../touchable-event';
import { ChatSVGS, useHandleMediaDownload } from '@zonofi/chats-common';
import { ACTUAL_WIDTH } from '../styles';
import { useFileDownloader } from '../helpers';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

interface AudioViewParams extends FileParams {
  onLongPress?: () => void;
  canDownlaod?: boolean;
}

const barWidth = 2;
const barGap = 1;
const barColor = '#D9D9D9';
const playedColor = '#595959';
const width = ACTUAL_WIDTH / 3;
const height = 40;

export const AudioView: React.FC<AudioViewParams> = ({
  link = '',
  filename = '',
  canDownlaod = true,
  onLongPress = () => {},
  generateLinkParams,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [pauseTime, setPauseTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const soundRef = useRef<Sound | null>(null);

  const { downloadFile, loading } = useFileDownloader();

  const onError = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: 'Error downloading media',
        responseStatus: 'Error',
        type: ErrorVariants.DANGER,
      })
    );
  };

  const onSuccess = (url: string, action: 'open' | 'download') => {
    if (action === 'open') {
      playAudio(url);
    } else if (action === 'download') {
      downloadFile(url, filename);
    }
  };

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
    filename,
    link,
  });

  const onMediaLink = async (action: 'open' | 'download') => {
    if (generateLinkParams) await getMedia(generateLinkParams, action);
  };

  // 🎵 Play audio and sync animation
  const playAudio = (url: string) => {
    if (soundRef.current) {
      // If already playing, stop and release the old one
      soundRef.current.stop(() => soundRef.current?.release());
      soundRef.current = null;
    }

    Sound.setCategory('Playback');
    const sound = new Sound(url, '', (error) => {
      if (error) return;

      soundRef.current = sound;
      const durationMs = sound.getDuration() * 1000;
      setAudioDuration(durationMs);
      setPauseTime(0);
      progressAnim.setValue(0);

      startAnimation(durationMs, 0);
      setIsPlaying(true);

      sound.play((success) => {
        setIsPlaying(false);
        if (success) {
          progressAnim.setValue(1);
          setPauseTime(0);
          setTimeout(() => progressAnim.setValue(0), 500);
        }
      });
    });
  };

  const startAnimation = (durationMs: number, fromValue = pauseTime) => {
    const remaining = 1 - fromValue;
    const remainingDuration = durationMs * remaining;

    animationRef.current = Animated.timing(progressAnim, {
      toValue: 1,
      duration: remainingDuration,
      useNativeDriver: false,
    });

    animationRef.current.start();
  };

  // Handle play/pause toggle
  const togglePlay = () => {
    const sound = soundRef.current;
    if (!sound) {
      onMediaLink('open');
      return;
    }

    if (isPlaying) {
      // Pause logic
      sound.getCurrentTime((time) => {
        const duration = sound.getDuration();
        const progress = duration ? time / duration : 0;
        setPauseTime(progress);
        progressAnim.stopAnimation((val) => setPauseTime(val));
        sound.pause();
        setIsPlaying(false);
      });
    } else {
      // Resume logic
      const duration = sound.getDuration();
      const fromSec = pauseTime * duration;

      sound.setCurrentTime(fromSec);
      setTimeout(() => {
        sound.play((success) => {
          setIsPlaying(false);
          if (success) {
            progressAnim.setValue(1);
            setPauseTime(0);
            setTimeout(() => progressAnim.setValue(0), 500);
          }
        });
      }, 100);

      startAnimation(audioDuration, pauseTime);
      setIsPlaying(true);
    }
  };

  const bars = useMemo(() => {
    const totalBars = Math.floor(width / (barWidth + barGap));
    return Array.from({ length: totalBars }, () => Math.random() * 0.6 + 0.4);
  }, []);

  const animatedWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width],
  });

  return (
    <View style={styles.wrapper}>
      <TouchableEvent
        disabled={isEmpty(filename) || isLoading}
        onPress={togglePlay}
        onLongPress={() => onLongPress?.()}
        style={{ opacity: isEmpty(filename) || isLoading ? 0.6 : 1 }}
      >
        {isPlaying ? <ChatSVGS.PauseIcon /> : <ChatSVGS.PlayIcon />}
      </TouchableEvent>

      <View>
        {/* Base waveform */}
        <Svg width={width} height={height}>
          {bars.map((amp, i) => {
            const barH = amp * height * 0.6;
            const x = i * (barWidth + barGap);
            const y = (height - barH) / 2;
            return (
              <Rect
                key={`bar-${i}`}
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={barWidth / 2}
                fill={barColor}
              />
            );
          })}
        </Svg>

        {/* Animated overlay */}
        <Animated.View
          style={[
            styles.animatedView,
            {
              width: animatedWidth,
              height,
            },
          ]}
        >
          <Svg width={width} height={height}>
            {bars.map((amp, i) => {
              const barH = amp * height * 0.6;
              const x = i * (barWidth + barGap);
              const y = (height - barH) / 2;
              return (
                <Rect
                  key={`played-${i}`}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barH}
                  rx={barWidth / 2}
                  fill={playedColor}
                />
              );
            })}
          </Svg>
        </Animated.View>
      </View>

      {canDownlaod && generateLinkParams && (
        <TouchableEvent
          disabled={isEmpty(filename)}
          onPress={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {loading || isLoading ? (
            <ActivityIndicator size={20} color={theme.text.highlight} />
          ) : (
            <ChatSVGS.DownloadIcon />
          )}
        </TouchableEvent>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    gap: 12,
  },
  animatedView: {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden',
  },
});
