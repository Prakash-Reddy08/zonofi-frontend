import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { InviteUserType } from '../types';

const shimmerColors = [
  colors['lightTheme'].chineseWhite,
  colors['lightTheme'].whiteSmoke,
  colors['lightTheme'].chineseWhite,
];

// Reusable ShimmerBox Component
const ShimmerBox: React.FC<{
  width: string | number;
  height: number;
  borderRadius?: number;
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginVertical?: number;
  alignSelf?: 'center' | 'flex-start' | 'flex-end';
}> = ({
  width,
  height,
  borderRadius,
  borderTopLeftRadius,
  borderTopRightRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  marginBottom,
  marginLeft,
  marginVertical,
  alignSelf,
}) => (
  <ShimmerPlaceholder
    visible={false}
    shimmerColors={shimmerColors}
    LinearGradient={LinearGradient}
    style={[
      {
        width,
        height,
        borderRadius,
        borderTopLeftRadius,
        borderTopRightRadius,
        borderBottomLeftRadius,
        borderBottomRightRadius,
        marginBottom,
        marginLeft,
        marginVertical,
      },
      alignSelf && { alignSelf },
    ]}
  />
);

export const HomeScreenLoader: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();

  return (
    <ScrollView style={globalStyles.flex1}>
      {loggedInUserType === InviteUserType.SALES_LOWER ? (
        <>
          {/* Top Section */}
          <View
            style={[
              styles.container,
              { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
            ]}
          >
            <ShimmerBox
              width="40%"
              height={25}
              marginBottom={20}
              borderRadius={8}
            />
            <View style={globalStyles.flexRowJcSpaceBetn}>
              {[...Array(3)].map((_, index) => (
                <ShimmerBox
                  key={index}
                  width={80}
                  height={60}
                  borderRadius={8}
                />
              ))}
            </View>
          </View>

          {/* Middle ShimmerBox */}
          <ShimmerBox
            width="92%"
            height={65}
            borderBottomLeftRadius={12}
            borderBottomRightRadius={12}
            alignSelf="center"
          />

          {/* Middle Section */}
          <View style={[styles.container, styles.middleContainer]}>
            <ShimmerBox
              width="50%"
              height={25}
              marginBottom={16}
              borderRadius={8}
            />
            <View style={globalStyles.flexRowJcSpaceBetn}>
              {[...Array(3)].map((_, index) => (
                <ShimmerBox
                  key={index}
                  width={80}
                  height={80}
                  borderRadius={40}
                />
              ))}
            </View>
          </View>

          {/* Bottom ShimmerBoxes */}
          <ShimmerBox
            width="92%"
            height={180}
            borderRadius={8}
            alignSelf="center"
            marginBottom={16}
            // marginVertical={16}
          />
          <ShimmerBox
            width="92%"
            height={180}
            borderRadius={8}
            alignSelf="center"
          />
        </>
      ) : (
        <>
          {/* Top Section for Non-SALES_LOWER User */}
          <ShimmerBox
            width="30%"
            height={20}
            marginBottom={16}
            marginLeft={16}
            borderRadius={8}
          />

          {/* Middle Section */}
          <View style={globalStyles.flexRowJcSpaceBetn}>
            {[...Array(3)].map((_, index) => (
              <ShimmerBox
                key={index}
                width="50%"
                height={140}
                marginLeft={16}
                borderRadius={8}
              />
            ))}
          </View>

          {/* Middle Container */}
          <View style={[styles.container, styles.middleContainer]}>
            {[...Array(2)].map((_, index) => (
              <View
                key={index}
                style={[globalStyles.flexRowJcSpaceBetn, globalStyles.mV10]}
              >
                <ShimmerBox width="45%" height={40} borderRadius={10} />
                <ShimmerBox width="45%" height={40} borderRadius={10} />
              </View>
            ))}
          </View>

          {/* Bottom ShimmerBoxes */}
          <ShimmerBox
            width="92%"
            height={155}
            borderRadius={8}
            alignSelf="center"
          />
          <ShimmerBox
            width="92%"
            height={155}
            borderRadius={8}
            alignSelf="center"
            marginVertical={16}
          />

          {/* Bottom Section */}
          <View style={[styles.container, styles.bottomContainer]}>
            <ShimmerBox
              width="50%"
              height={25}
              marginBottom={16}
              borderRadius={8}
            />
            <View style={globalStyles.flexRowJcSpaceBetn}>
              {[...Array(3)].map((_, index) => (
                <ShimmerBox
                  key={index}
                  width={80}
                  height={80}
                  borderRadius={40}
                />
              ))}
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginHorizontal: 16,
    backgroundColor: colors['lightTheme'].snowColor,
  },
  middleContainer: {
    marginVertical: 16,
    borderRadius: 12,
  },
  bottomContainer: {
    marginBottom: 12,
    borderRadius: 12,
  },
});
