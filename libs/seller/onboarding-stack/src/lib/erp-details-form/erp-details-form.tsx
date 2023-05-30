import {
  useAddErpDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  UploadOption,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ErpDetailsFormProps {
  navigate: () => void;
  workspaceId: string;
}

enum DocumentSubType {
  SAMPLE_ORDER = 'sample_order',
  SAMPLE_RETURN_ORDER = 'sample_return_order',
  SAMPLE_PRODUCT_MAPPING = 'sample_product_mapping',
  SAMPLE_STOCK_INVENTORY = 'sample_stock_inventory',
}

export const ErpDetailsForm: React.FC<ErpDetailsFormProps> = ({
  navigate,
  workspaceId,
}) => {
  const [post, response] = useAddErpDetailsMutation();
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [valid, setValid] = useState(false);
  const [error, setError] = useState(false);
  const [fileUploaded, setFileUploaded] = useState({
    [DocumentSubType.SAMPLE_ORDER]: false,
    [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: false,
    [DocumentSubType.SAMPLE_RETURN_ORDER]: false,
    [DocumentSubType.SAMPLE_STOCK_INVENTORY]: false,
  });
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

  useEffect(() => {
    if (Object.values(fileUploaded).some((x) => x) && !valid) {
      setError(true);
    } else {
      setError(false);
    }
  }, [valid, fileUploaded]);

  const onUpload = async (
    type: DocumentSubType,
    entityId: string,
    mimeType: string
  ) => {
    const response = await upload({
      workspaceId: workspaceId,
      documentType: 'customer',
      entityId: entityId,
      mimeType: mimeType,
      subType: type,
      sequenceNo: '1',
    }).unwrap();
    return response.presignedUrl;
  };

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.left}>
          <InputField
            label={Strings.ERP_NAME}
            initialValue={data.erpName}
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
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_ORDER,
                `${DocumentSubType.SAMPLE_ORDER}-${workspaceId}`,
                mimeType
              )
            }
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_ORDER]: value,
              })
            }
          />
          <UploadOption
            label={Strings.SAMPLE_PRODUCT_MAPPING_FILE}
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_PRODUCT_MAPPING,
                `${DocumentSubType.SAMPLE_PRODUCT_MAPPING}-${workspaceId}`,
                mimeType
              )
            }
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: value,
              })
            }
          />
        </View>
        <View style={styles.right}>
          <InputField
            label={Strings.ERP_VERSION}
            initialValue={data.erpVersion}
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
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_RETURN_ORDER,
                `${DocumentSubType.SAMPLE_RETURN_ORDER}-${workspaceId}`,
                mimeType
              )
            }
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_RETURN_ORDER]: value,
              })
            }
          />
          <UploadOption
            label={Strings.SAMPLE_STOCK_INVENTORY_FILE}
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_STOCK_INVENTORY,
                `${DocumentSubType.SAMPLE_STOCK_INVENTORY}-${workspaceId}`,
                mimeType
              )
            }
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_STOCK_INVENTORY]: value,
              })
            }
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
  },
  left: { paddingRight: wp(1), width: wp(25) },
  right: { paddingLeft: wp(1), width: wp(25) },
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
