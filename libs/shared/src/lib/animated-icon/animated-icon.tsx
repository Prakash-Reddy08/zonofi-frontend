// import {  fontConfig } from '../fonts/fonts';
// import  {colors} from '../colors/colors';
// import React from 'react';
// import { StyleSheet, View } from 'react-native';
// import Icon from 'react-native-easy-icon';
// import Animated, {
//   Easing,
//   interpolate,
//   useAnimatedStyle,
//   useSharedValue,
//   withTiming,
// } from 'react-native-reanimated';

// interface AnimatedIconProps {
//   visible: boolean;
//   size?: number;
// }
// export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
//   visible,
//   size = 25,
// }) => {
//   const viewOpacity = useSharedValue(0);
//   const AnimatedIcon = Animated.createAnimatedComponent(Icon);
//   const cardStyle = useAnimatedStyle(() => {
//     const opacity = interpolate(viewOpacity.value, [0, 1], [0, 1]);
//     return {
//       opacity,
//     };
//   }, [viewOpacity]);

//   const show = () => {
//     viewOpacity.value = withTiming(1, {
//       duration: 200,
//       easing: Easing.linear,
//     });
//   };

//   const hide = () => {
//     viewOpacity.value = withTiming(0, {
//       duration: 200,
//       easing: Easing.linear,
//     });
//   };

//   React.useEffect(() => {
//     if (visible) {
//       show();
//     } else {
//       hide();
//     }
//   }, [visible]);
//   return (
//     <View
//       style={[
//         styles.iconContainer,
//         {
//           height: size,
//           width: size,
//           borderRadius: size / 2,
//         },
//       ]}
//     >
//       <AnimatedIcon
//         name="checkmark-circle"
//         type="ionicon"
//         color={colors.munsellGreen.color}
//         size={size}
//         //@ts-ignore
//         style={[styles.icon, cardStyle]}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   icon: {
//     textAlign: 'center',
//     textAlignVertical: 'center',
//     marginTop: -1.6,
//   },
//   iconContainer: {
//     borderStyle: 'solid',
//     borderColor: colors.darkGunmetal.primary,
//     borderWidth: 1,
//     backgroundColor: colors.chineseBlack.color,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
