import React from 'react';
import { View } from 'react-native';
import { Container } from './container';
import {
  colors,
  globalStyles,
  Strings,
  Switch,
  Text,
  UploadDispatchFrom,
} from '@zonofi/zono-app';
import { TextInputWithIcon } from './text-input-with-icon';

interface Props {
  uploadForm: UploadDispatchFrom;
  onUpdateForm: (params: Partial<UploadDispatchFrom>) => void;
}
export const DispatchDeliveryEditSection: React.FC<Props> = ({
  uploadForm,
  onUpdateForm,
}) => {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  return (
    <Container style={[globalStyles.gap16]}>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        <Switch
          value={isVisible}
          onValueChange={() => {
            setIsVisible((prev) => !prev);
          }}
          defaultStyles={{
            headColor: colors['lightTheme'].dimGray,
            bgColor: colors['lightTheme'].snowColor,
          }}
          activeStyles={{
            headColor: colors['lightTheme'].white,
            bgColor: colors['lightTheme'].limeGreen,
          }}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          Terms of delivery
        </Text>
      </View>
      {isVisible && (
        <TextInputWithIcon
          title={Strings.ENTER_TERMS_OF_DELIVERY}
          placeholder={Strings.ENTER_HERE}
          value={uploadForm['termsOfDelivery']}
          onChangeText={(text) => {
            onUpdateForm({
              termsOfDelivery: text,
            });
          }}
          multiline
          style={[globalStyles.height50]}
        />
      )}
    </Container>
  );
};
