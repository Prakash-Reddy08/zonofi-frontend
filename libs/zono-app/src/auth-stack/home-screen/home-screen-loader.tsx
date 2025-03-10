import React from 'react';
import { ScrollView, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { globalStyles } from '../../styles';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { InviteUserType } from '../../types';

interface HomeScreenLoaderProps {
  isLoading: boolean;
}
export const HomeScreenLoader: React.FC<HomeScreenLoaderProps> = (props) => {
  const { isLoading } = props;
  const loggedInUserType = useGetLoggedInUserType();

  return (
    <ScrollView style={[globalStyles.flex1]}>
      {loggedInUserType === InviteUserType.SALES_LOWER ? (
        <>
          <View
            style={[
              globalStyles.p16,
              globalStyles.mH16,
              globalStyles.borderRdTop12,
              { backgroundColor: '#f0f0f0' },
            ]}
          >
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
              style={[
                { width: '40%' },
                globalStyles.height25,
                globalStyles.borderRd8,
                globalStyles.mB20,
              ]}
              LinearGradient={LinearGradient}
            />
            <View style={[globalStyles.flexRowJcSpaceBetn]}>
              {[...Array(3)].map((_, index) => (
                <ShimmerPlaceholder
                  key={index}
                  visible={!isLoading}
                  shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                  LinearGradient={LinearGradient}
                  style={[{ width: 80, height: 60 }, globalStyles.borderRd8]}
                />
              ))}
            </View>
          </View>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            style={[
              globalStyles.width92per,
              { height: 65 },
              globalStyles.borderRdBottom12,
              globalStyles.alignSelfCenter,
            ]}
            LinearGradient={LinearGradient}
          />
          <View
            style={[
              { backgroundColor: '#f0f0f0' },
              globalStyles.p20,
              globalStyles.borderRd12,
              globalStyles.mV16,
              globalStyles.mH16,
            ]}
          >
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
              LinearGradient={LinearGradient}
              style={[
                { wodth: '50%' },
                globalStyles.height25,
                globalStyles.borderRd8,
                globalStyles.mB16,
              ]}
            />
            <View style={[globalStyles.flexRowJcSpaceBetn]}>
              {[...Array(3)].map((_, index) => (
                <ShimmerPlaceholder
                  key={index}
                  visible={!isLoading}
                  shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                  LinearGradient={LinearGradient}
                  style={[{ width: 80, height: 80 }, globalStyles.borderRd40]}
                />
              ))}
            </View>
          </View>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            LinearGradient={LinearGradient}
            style={[
              globalStyles.width92per,
              { height: 180 },
              globalStyles.borderRd8,
              globalStyles.alignSelfCenter,
            ]}
          />

          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            LinearGradient={LinearGradient}
            style={[
              globalStyles.width92per,
              { height: 180 },
              globalStyles.borderRd8,
              globalStyles.alignSelfCenter,
              globalStyles.mV16,
            ]}
          />
        </>
      ) : (
        <>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            style={[
              { width: '30%' },
              globalStyles.height20,
              globalStyles.borderRd8,
              globalStyles.mB16,
              globalStyles.mL16,
            ]}
            LinearGradient={LinearGradient}
          />

          <View style={[globalStyles.flexRowJcSpaceBetn]}>
            {[...Array(3)].map((_, index) => (
              <ShimmerPlaceholder
                key={index}
                visible={!isLoading}
                shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                LinearGradient={LinearGradient}
                style={[
                  { width: '50%' },
                  globalStyles.height140,
                  globalStyles.borderRd8,
                  globalStyles.mL16,
                ]}
              />
            ))}
          </View>

          <View
            style={[
              globalStyles.p16,
              globalStyles.mH16,
              globalStyles.borderRd16,
              globalStyles.mV16,
              { backgroundColor: '#f0f0f0' },
            ]}
          >
            {[...Array(2)].map((_, index) => (
              <View
                key={index}
                style={[globalStyles.flexRowJcSpaceBetn, globalStyles.mV10]}
              >
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                  style={[
                    globalStyles.height40,
                    globalStyles.borderRd10,
                    globalStyles.width45per,
                  ]}
                  LinearGradient={LinearGradient}
                />
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                  style={[
                    globalStyles.height40,
                    globalStyles.borderRd10,
                    globalStyles.width45per,
                  ]}
                  LinearGradient={LinearGradient}
                />
              </View>
            ))}
          </View>

          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            LinearGradient={LinearGradient}
            style={[
              globalStyles.width92per,
              globalStyles.height155,
              globalStyles.borderRd8,
              globalStyles.alignSelfCenter,
            ]}
          />

          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
            LinearGradient={LinearGradient}
            style={[
              globalStyles.width92per,
              globalStyles.height155,
              globalStyles.borderRd8,
              globalStyles.alignSelfCenter,
              globalStyles.mV16,
            ]}
          />

          <View
            style={[
              { backgroundColor: '#f0f0f0' },
              globalStyles.p20,
              globalStyles.borderRd12,
              globalStyles.mB12,
              globalStyles.mH16,
            ]}
          >
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
              LinearGradient={LinearGradient}
              style={[
                { wodth: '50%' },
                globalStyles.height25,
                globalStyles.borderRd8,
                globalStyles.mB16,
              ]}
            />
            <View style={[globalStyles.flexRowJcSpaceBetn]}>
              {[...Array(3)].map((_, index) => (
                <ShimmerPlaceholder
                  key={index}
                  visible={!isLoading}
                  shimmerColors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                  LinearGradient={LinearGradient}
                  style={[{ width: 80, height: 80 }, globalStyles.borderRd40]}
                />
              ))}
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
};
