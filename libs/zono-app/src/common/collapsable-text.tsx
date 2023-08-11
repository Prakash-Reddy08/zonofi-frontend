import {
  NativeSyntheticEvent,
  TextLayoutEventData,
  View,
  useWindowDimensions,
} from 'react-native';
import { globalStyles } from '../styles';
import { Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import React from 'react';

interface CollapsableTextProps {}
const MAX_LINES = 2;
export const CollapsableText: React.FC<CollapsableTextProps> = () => {
  const [showMore, setShowMore] = React.useState(false);
  const [truncatedText, setTruncatedText] = React.useState('');
  const windowWidth = useWindowDimensions().width;
  const textRef = React.useRef<React.LegacyRef<Text>>();
  const [textShown, setTextShown] = React.useState(false); //To show ur remaining Text
  const [lengthMore, setLengthMore] = React.useState(false); //to show the "Read more & Less Line"
  const toggleNumberOfLines = () => {
    //To toggle the show text or hide it
    setTextShown(!textShown);
  };

  const [containerWidth, setContainerWidth] = React.useState(0);
  const text =
    'Bioever Presents The New Guards Against Sunburn Water Resistant Sunscreen Lotion. Bioever Bioever Presents The New Guards Against Sunburn Water Resistant Sunscreen Lotion. Bioever Bioever Presents The New Guards Against Sunburn Water Resistant Sunscreen Lotion. Bioever';

  const onTextLayout = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    const { lines } = event.nativeEvent;
    if (lines.length >= MAX_LINES) {
      const lastVisibleLine = lines[0].width;
      const lastVisibleLine1 = lines[0].text;
      const lastVisibleLine2 = lines[1].text;
      const lastVisibleLine3 = lines[1].descender;

      console.log(
        lastVisibleLine,
        lastVisibleLine1,
        lastVisibleLine2,
        lastVisibleLine3,
        lines.length,
        'LAST'
      );
      // const lastVisibleCharacterIndex =
      //   lastVisibleLine.index + lastVisibleLine.length;
      // const charactersPerLine = lastVisibleCharacterIndex / MAX_LINES;
      // const maxCharacters =
      //   Math.floor(charactersPerLine / 2) + lastVisibleCharacterIndex;
      // setTruncatedText(text.slice(0, maxCharacters));
      setShowMore(true);
    }
  };
  return (
    <View style={[globalStyles.flexRow]}>
      <Text
        //               onTextLayout={(event) => {
        //                 const { width } = event.nativeEvent;
        // setContainerWidth(width);
        //               }}
        onTextLayout={onTextLayout}
        // onLayout={(event) => {
        //   const { width } = event.nativeEvent.layout;
        //   setContainerWidth(width);
        // }}
        // onTextLayout={({ nativeEvent: { lines } }) => {
        //   if (lines.length > MAX_LINES) {
        //     setShowMore(true);
        //   }
        // }}
        numberOfLines={textShown ? undefined : MAX_LINES}
        ellipsizeMode={textShown ? 'middle' : 'tail'}
      >
        {/* {showMore ? text : truncatedText} */}
        {text}
        {truncatedText}
      </Text>

      {lengthMore && (
        <TouchableOpacity style={{ alignSelf: 'flex-end' }}>
          <Text onPress={toggleNumberOfLines}>
            {textShown ? 'Show Less' : 'Show More'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
