import React, { useState } from 'react';
import { AccordionT, AccordionTouchable } from '../common';
import Animated, {
  Easing,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { mix } from '@shopify/react-native-skia';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { SVGS } from '../assets';

interface DetailsAccordianProps {
  title: string;
  info: { header: string; value: string }[];
}

export const DetailsAccordian: React.FC<DetailsAccordianProps> = ({
  title,
  info,
}) => {
  const animatedRef = useAnimatedRef<View>();
  const open = useSharedValue(false);
  const [expanded, setExpanded] = useState(false);
  const height = useSharedValue(0);

  return (
    <React.Fragment>
      <View
        style={[
          globalStyles.pV12,
          expanded ? globalStyles.topBorderR8 : globalStyles.borderRd8,
          globalStyles.mT12,
          globalStyles.pH12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.flex1]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {title}
          </Text>
          <AccordionTouchable
            touchableStyle={[globalStyles.p10]}
            height={height}
            open={open}
            animatedRef={animatedRef}
            sideEffects={() => setExpanded(!expanded)}
          >
            {expanded ? <SVGS.TopArrow /> : <SVGS.LeftArrow />}
          </AccordionTouchable>
        </View>
        {!expanded && (
          <Animated.View>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].textPrimary },
                globalStyles.pV2,
              ]}
            >
              {info?.map((item) => (
                <>
                  {`${item.header} `}
                  <Text
                    style={{ color: colors['lightTheme'].textSecondary }}
                  >{`${item?.value},`}</Text>
                </>
              ))}
            </Text>
          </Animated.View>
        )}
      </View>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <View
          style={[
            globalStyles.bottomBorderR8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          {info?.map((item, i) => (
            <View
              key={i}
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.p12,
              ]}
            >
              <HeaderWithSub
                header={item.header}
                sub={item.value}
                subPositionEnd={'flex-start'}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
              />
            </View>
          ))}
        </View>
      </AccordionT>
    </React.Fragment>
  );
};
