import {
  getWorkspaceId,
  useAddErpDetailsMutation,
  useAppSelector,
  useLazyGetWorkspaceQuery,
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
import { StyleSheet, View } from 'react-native';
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

  const [data, setData] = useState<{
    erpName: string;
    erpVersion: string;
  }>({
    erpName: '',
    erpVersion: '',
  });

  const onSubmit = () => {
    post({ workspaceId: workspaceId, ...data });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigate();
    }
  }, [response]);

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
    <View style={styles.container}>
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
          <UploadOption
            label={Strings.SAMPLE_ORDER_FILE}
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_ORDER,
                `${DocumentSubType.SAMPLE_ORDER}-${workspaceId}`,
                mimeType
              )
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
          <UploadOption
            label={Strings.SAMPLE_RETURN_ORDER_FILE}
            getPresignedUrl={(mimeType: string) =>
              onUpload(
                DocumentSubType.SAMPLE_RETURN_ORDER,
                `${DocumentSubType.SAMPLE_RETURN_ORDER}-${workspaceId}`,
                mimeType
              )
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
          />
        </View>
      </View>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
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
    justifyContent: 'space-between',
  },
  left: { paddingRight: wp(1) },
  right: { paddingLeft: wp(1) },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(12),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
});

export default ErpDetailsForm;
