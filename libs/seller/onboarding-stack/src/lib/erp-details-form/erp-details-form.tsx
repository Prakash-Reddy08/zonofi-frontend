import {
  useAddErpDetailsMutation,
  DocumentSubType,
  DocumentMimeTypes,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  colors,
  fontConfig,
} from '@zonofi/shared';
import { UploadOption } from '@zonofi/seller-design-system';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export interface ErpDetailsFormProps {
  navigate: () => void;
  workspaceId: string;
}

export const ErpDetailsForm: React.FC<ErpDetailsFormProps> = ({
  navigate,
  workspaceId,
}) => {
  const [post, response] = useAddErpDetailsMutation();

  const [valid, setValid] = useState(false);
  const [error, setError] = useState(false);

  const [data, setData] = useState<{
    erpName: string;
    erpVersion: string;
  }>({
    erpName: '',
    erpVersion: '',
  });

  const onSubmit = () => {
    if (valid) {
      post({ workspaceId: workspaceId, ...data });
    } else {
      navigate();
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate();
    }
  }, [response]);

  useEffect(() => {
    if (Object.values(data).filter((x) => _.isEmpty(x)).length === 0) {
      setValid(true);
    } else {
      setValid(false);
    }
  }, [data]);

  const allowedDocumentTypes = [
    DocumentMimeTypes.CSV,
    DocumentMimeTypes.PDF,
    DocumentMimeTypes.TXT,
    DocumentMimeTypes.XLS,
    DocumentMimeTypes.XLSX,
  ];

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.left}>
          <InputField
            label={Strings.ERP_NAME}
            initialValue={data.erpName}
            containerStyle={{ width: 362 }}
            onValidate={(isValid, text) => {
              if (isValid) {
                setData({ ...data, erpName: text });
              }
            }}
          />
          {error && _.isEmpty(data.erpName) && (
            <Text style={styles.error}>{'ERP Name cannot be empty'}</Text>
          )}

          <UploadOption
            label={Strings.SAMPLE_ORDER_FILE}
            documentMimeTypes={allowedDocumentTypes}
            docSubType={DocumentSubType.SAMPLE_ORDER}
            containerStyles={{ width: 362, marginTop: 10 }}
            edit={true}
          />
          <UploadOption
            label={Strings.SAMPLE_PRODUCT_MAPPING_FILE}
            docSubType={DocumentSubType.SAMPLE_PRODUCT_MAPPING}
            containerStyles={{ width: 362 }}
            edit={true}
            documentMimeTypes={allowedDocumentTypes}
          />
        </View>
        <View style={styles.right}>
          <InputField
            label={Strings.ERP_VERSION}
            initialValue={data.erpVersion}
            containerStyle={{ width: 362 }}
            onValidate={(isValid, text) => {
              if (isValid) {
                setData({ ...data, erpVersion: text });
              }
            }}
          />
          {error && _.isEmpty(data.erpVersion) && (
            <Text style={styles.error}>{'ERP Version cannot be empty'}</Text>
          )}
          <UploadOption
            label={Strings.SAMPLE_RETURN_ORDER_FILE}
            docSubType={DocumentSubType.SAMPLE_RETURN_ORDER}
            containerStyles={{ width: 362, marginTop: 10 }}
            edit={true}
            documentMimeTypes={allowedDocumentTypes}
          />
          <UploadOption
            label={Strings.SAMPLE_STOCK_INVENTORY_FILE}
            docSubType={DocumentSubType.SAMPLE_STOCK_INVENTORY}
            documentMimeTypes={allowedDocumentTypes}
            containerStyles={{ width: 362 }}
            edit={true}
          />
        </View>
      </View>
      <Button
        variant={valid ? 'gradient' : 'plain'}
        disabled={!valid}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        plainColor={colors.chineseWhite.primary}
        text="Save & Continue"
        outerStyle={styles.button}
        onPress={onSubmit}
        textStyle={styles.buttonText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(10),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: wp(5),
    marginLeft: 20,
  },
  left: { paddingRight: wp(1), width: wp(30) },
  right: { paddingLeft: wp(0), width: wp(20) },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(25),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  error: {
    fontSize: 12,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeRegular,
  },
});

export default ErpDetailsForm;
