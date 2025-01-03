import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChatSVGS } from '@zonofi/chats-common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface ConversationShimmerInterface {
  onGoBack: () => void;
}
export const ConversationShimmer: React.FC<ConversationShimmerInterface> = ({
  onGoBack,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const insets = useSafeAreaInsets();

  const renderShimmer = (
    height: number,
    width: number,
    additionalStyles = {}
  ) => (
    <ShimmerView
      height={height}
      width={width}
      visible={false}
      shimmerStyle={[additionalStyles, { borderRadius: 6 }]}
    />
  );

  return (
    <View style={{ marginTop: insets.top }}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.flexRow}>
          <TouchableOpacity onPress={onGoBack}>
            <ChatSVGS.BackIcon />
          </TouchableOpacity>
          <View style={styles.leftHeader}>
            {renderShimmer(ACTUAL_HEIGHT * 0.014, ACTUAL_WIDTH * 0.24)}
            {renderShimmer(ACTUAL_HEIGHT * 0.014, ACTUAL_WIDTH * 0.24)}
          </View>
        </View>

        <View style={styles.flexRow}>
          {renderShimmer(ACTUAL_HEIGHT * 0.034, ACTUAL_WIDTH * 0.09)}
          {renderShimmer(ACTUAL_HEIGHT * 0.034, ACTUAL_WIDTH * 0.09, {
            marginLeft: 10,
          })}
        </View>
      </View>

      {/* Chat Content */}
      <View style={styles.chatContent}>
        {[...Array(6)].map((_, index) => {
          const alignSelfStyle = {
            alignSelf: index % 2 === 0 ? 'flex-start' : 'flex-end',
          };

          return (
            <View key={index} style={[{ paddingBottom: 16 }, alignSelfStyle]}>
              <View style={{ gap: 10 }}>
                {renderShimmer(
                  ACTUAL_HEIGHT * 0.1,
                  ACTUAL_WIDTH * 0.45,
                  alignSelfStyle
                )}
                {renderShimmer(
                  ACTUAL_HEIGHT * 0.015,
                  ACTUAL_WIDTH * 0.3,
                  alignSelfStyle
                )}
                {renderShimmer(
                  ACTUAL_HEIGHT * 0.015,
                  ACTUAL_WIDTH * 0.2,
                  alignSelfStyle
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
    backgroundColor: '#ffff',
    height: 60,
  },
  flexRow: { flexDirection: 'row' },
  leftHeader: {
    gap: 5,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatContent: { padding: 16, backgroundColor: '#F4F5F7' },
});
