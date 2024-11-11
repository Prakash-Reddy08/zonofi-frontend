import React, { useState } from 'react';
import { AccordionT, AccordionTouchable, Text } from '../common';
import Animated, {
  useAnimatedRef,
  useSharedValue,
} from 'react-native-reanimated';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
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
              globalStyles.ttHovesDemiBold16,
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
            {expanded ? (
              <SVGS.TopArrow
                //@ts-ignore
                height={8}
                width={16}
              />
            ) : (
              <SVGS.LeftArrow
                //@ts-ignore
                height={16}
                width={8}
              />
            )}
          </AccordionTouchable>
        </View>
        {!expanded && (
          <Animated.View>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[
                globalStyles.ttHovesMedium10,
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
                globalStyles.pH12,
              ]}
            >
              <HeaderWithSub
                header={item.header}
                sub={item.value}
                headerFontStyle={globalStyles.ttHovesMedium10}
                subFontStyle={globalStyles.ttHovesRegular14}
              />
            </View>
          ))}
        </View>
      </AccordionT>
    </React.Fragment>
  );
};
