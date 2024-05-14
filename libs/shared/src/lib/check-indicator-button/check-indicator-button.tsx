// import {  fontConfig } from '../fonts/fonts';
// import  {colors} from '../colors/colors';
// import {
//   heightPercentageToDPBoundsViewPort as hvp,
//   widthPercentageToDPBoundsViewPort as wvp,
// } from '../helpers/responsive-dimensions-viewport';
// import React from 'react';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import Icon from 'react-native-easy-icon';
// import Animated, {
//   Easing,
//   interpolate,
//   useAnimatedStyle,
//   useSharedValue,
//   withTiming,
// } from 'react-native-reanimated';

// interface CheckIndicatorButtonProps {
//   text: string;
//   visible: boolean;
//   size?: number;
//   onPress: () => void;
// }
// export const CheckIndicatorButton: React.FC<CheckIndicatorButtonProps> = ({
//   text,
//   visible,
//   size = 25,
//   onPress,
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
//     <TouchableOpacity style={styles.container} onPress={onPress}>
//       <Text style={styles.text}>{text}</Text>
//       <View
//         style={[
//           styles.iconContainer,
//           {
//             height: size,
//             width: size,
//             borderRadius: size / 2,
//           },
//         ]}
//       >
//         <AnimatedIcon
//           name="checkmark-circle"
//           type="ionicon"
//           color={colors.munsellGreen.color}
//           size={size}
//           //@ts-ignore
//           style={[styles.icon, cardStyle]}
//         />
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     backgroundColor: colors.eerieBlack.color,
//     paddingHorizontal: wvp(10),
//     paddingVertical: hvp(15),
//     borderRadius: 8,
//     alignItems: 'center',
//     justifyContent: 'space-evenly',
//     width: '44%',
//   },
//   text: {
//     ...fontConfig.default.regular,
//     color: colors.white.color,
//     fontSize: 14,
//     paddingRight: hvp(48),
//   },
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
