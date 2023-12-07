import {
  useAddErpDetailsMutation,
  useLazyDeleteDocumentQuery,
  useLazyGetDocumentsQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  RemoveFromS3,
  Strings,
  UploadOption,
  colors,
  downloadFile,
  fontConfig,
  getS3FileSize,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Linking } from 'react-native';
import { DeleteWarningModal } from '@zonofi/seller-design-system';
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

  const [getSampleOrderDocument, sampleOrderDocumentResponse] =
    useLazyGetDocumentsQuery();
  const [
    getSampleProductMappingDocument,
    sampleProductMappingDocumentResponse,
  ] = useLazyGetDocumentsQuery();
  const [getSampleReturnOrder, sampleReturnOrderResponse] =
    useLazyGetDocumentsQuery();
  const [getSampleStockInventory, sampleStockInventoryResponse] =
    useLazyGetDocumentsQuery();

  const [valid, setValid] = useState(false);
  const [error, setError] = useState(false);
  const [deleteDocument, deleteDocumentResponse] = useLazyDeleteDocumentQuery();
  const [fileUploaded, setFileUploaded] = useState({
    [DocumentSubType.SAMPLE_ORDER]: false,
    [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: false,
    [DocumentSubType.SAMPLE_RETURN_ORDER]: false,
    [DocumentSubType.SAMPLE_STOCK_INVENTORY]: false,
  });
  const [fileSize, setFileSize] = useState({
    [DocumentSubType.SAMPLE_ORDER]: 0,
    [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: 0,
    [DocumentSubType.SAMPLE_RETURN_ORDER]: 0,
    [DocumentSubType.SAMPLE_STOCK_INVENTORY]: 0,
  });

  const getFileSize = async (url: string, docType: DocumentSubType) => {
    const size = await getS3FileSize(url);
    setFileSize({ ...fileSize, [docType]: Number(size) });
  };

  const [warningMessage, setWarningMessage] = useState('');
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocumentSubType>();
  const [cancelUpload, setCancelUpload] = useState(false);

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

  const onDelete = async (
    type: DocumentSubType,
    entityId: string,
    deleteWithoutWarning: boolean
  ) => {
    const response = await deleteDocument({
      documentType: 'customer',
      entityId,
      subType: type,
      sequenceNo: '1',
      workspaceId,
    });
    deleteWithoutWarning &&
      response?.data?.forEach(async (x) => {
        await RemoveFromS3(x?.url);
      });
  };
  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  const handleDeleteDocument = () => {
    if (!_.isEmpty(deleteDocumentResponse?.data)) {
      deleteDocumentResponse?.data?.forEach(async (x) => {
        try {
          const res = await RemoveFromS3(x?.url);
          if (res) {
            if (selectedDoc === DocumentSubType.SAMPLE_ORDER) {
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_ORDER]: false,
              });
            } else if (selectedDoc === DocumentSubType.SAMPLE_PRODUCT_MAPPING) {
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: false,
              });
            } else if (selectedDoc === DocumentSubType.SAMPLE_RETURN_ORDER) {
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_RETURN_ORDER]: false,
              });
            } else if (selectedDoc === DocumentSubType.SAMPLE_STOCK_INVENTORY) {
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_STOCK_INVENTORY]: false,
              });
            }
          }
        } catch (e) {
          console.log('error', e);
        }
      });
    }
    setOpenWarningModal(false);
  };

  const onDownload = async (type: DocumentSubType, getDocument: any) => {
    const response = await getDocument({
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
      subType: type,
      entityId: `${type}-${workspaceId}`,
    });

    const url = response?.data ? response?.data[0].url : '';
    if (url.length > 0) {
      Linking.openURL(url)
    }
  };

  useEffect(() => {
    const payload = {
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
    };
    getSampleOrderDocument({
      ...payload,
      subType: DocumentSubType.SAMPLE_ORDER,
      entityId: `${DocumentSubType.SAMPLE_ORDER}-${workspaceId}`,
    });
    getSampleProductMappingDocument({
      ...payload,
      subType: DocumentSubType.SAMPLE_PRODUCT_MAPPING,
      entityId: `${DocumentSubType.SAMPLE_PRODUCT_MAPPING}-${workspaceId}`,
    });
    getSampleReturnOrder({
      ...payload,
      subType: DocumentSubType.SAMPLE_RETURN_ORDER,
      entityId: `${DocumentSubType.SAMPLE_RETURN_ORDER}-${workspaceId}`,
    });

    getSampleStockInventory({
      ...payload,
      subType: DocumentSubType.SAMPLE_STOCK_INVENTORY,
      entityId: `${DocumentSubType.SAMPLE_STOCK_INVENTORY}-${workspaceId}`,
    });
  }, []);

  useEffect(() => {
    if (!_.isEmpty(sampleOrderDocumentResponse?.data)) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_ORDER]: true,
      });
      getFileSize(
        //@ts-ignore
        sampleOrderDocumentResponse?.data[0]?.url,
        DocumentSubType.SAMPLE_ORDER
      );
    } else {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_ORDER]: false,
      });
    }
  }, [sampleOrderDocumentResponse]);

  useEffect(() => {
    if (!_.isEmpty(sampleProductMappingDocumentResponse?.data)) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: true,
      });
      getFileSize(
        //@ts-ignore
        sampleProductMappingDocumentResponse?.data[0]?.url,
        DocumentSubType.SAMPLE_PRODUCT_MAPPING
      );
    } else {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: false,
      });
    }
  }, [sampleProductMappingDocumentResponse]);

  useEffect(() => {
    if (!_.isEmpty(sampleReturnOrderResponse?.data)) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_RETURN_ORDER]: true,
      });
      getFileSize(
        //@ts-ignore
        sampleReturnOrderResponse?.data[0]?.url,
        DocumentSubType.SAMPLE_RETURN_ORDER
      );
    } else {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_RETURN_ORDER]: false,
      });
    }
  }, [sampleReturnOrderResponse]);

  useEffect(() => {
    if (!_.isEmpty(sampleStockInventoryResponse?.data)) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_STOCK_INVENTORY]: true,
      });
      getFileSize(
        //@ts-ignore
        sampleStockInventoryResponse?.data[0]?.url,
        DocumentSubType.SAMPLE_STOCK_INVENTORY
      );
    } else {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.SAMPLE_STOCK_INVENTORY]: false,
      });
    }
  }, [sampleStockInventoryResponse]);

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
            docType={'Sample_Order'}
            isFileUploded={fileUploaded[DocumentSubType.SAMPLE_ORDER]}
            containerStyles={{ width: 362, marginTop: 10 }}
            fileSize_={fileSize[DocumentSubType.SAMPLE_ORDER]}
            cancelUpload={cancelUpload}
            setCancelUpload={setCancelUpload}
            onDelete={(val) => {
              setWarningMessage(
                'Are you sure, want to remove sample order document'
              );
              onDelete(
                DocumentSubType.SAMPLE_ORDER,
                `${DocumentSubType.SAMPLE_ORDER}-${workspaceId}`,
                !val
              );
              setSelectedDoc(DocumentSubType.SAMPLE_ORDER);
              setOpenWarningModal(val);
            }}
            onDownload={() =>
              onDownload(DocumentSubType.SAMPLE_ORDER, getSampleOrderDocument)
            }
            edit={true}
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
            containerStyles={{ width: 362 }}
            isFileUploded={fileUploaded[DocumentSubType.SAMPLE_PRODUCT_MAPPING]}
            docType={'Sample_Product_Mapping'}
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_PRODUCT_MAPPING]: value,
              })
            }
            edit={true}
            fileSize_={fileSize[DocumentSubType.SAMPLE_PRODUCT_MAPPING]}
            cancelUpload={cancelUpload}
            setCancelUpload={setCancelUpload}
            onDelete={(val) => {
              setWarningMessage(
                'Are you sure, want to remove sample product mapping document'
              );
              onDelete(
                DocumentSubType.SAMPLE_PRODUCT_MAPPING,
                `${DocumentSubType.SAMPLE_PRODUCT_MAPPING}-${workspaceId}`,
                !val
              );
              setSelectedDoc(DocumentSubType.SAMPLE_PRODUCT_MAPPING);
              setOpenWarningModal(val);
            }}
            onDownload={() =>
              onDownload(
                DocumentSubType.SAMPLE_PRODUCT_MAPPING,
                getSampleProductMappingDocument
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
            docType={'Sample_Return_Order'}
            isFileUploded={fileUploaded[DocumentSubType.SAMPLE_RETURN_ORDER]}
            containerStyles={{ width: 362, marginTop: 10 }}
            edit={true}
            fileSize_={fileSize[DocumentSubType.SAMPLE_RETURN_ORDER]}
            cancelUpload={cancelUpload}
            setCancelUpload={setCancelUpload}
            onDelete={(val) => {
              setWarningMessage(
                'Are you sure, want to remove sample return order document'
              );
              onDelete(
                DocumentSubType.SAMPLE_RETURN_ORDER,
                `${DocumentSubType.SAMPLE_RETURN_ORDER}-${workspaceId}`,
                !val
              );
              setSelectedDoc(DocumentSubType.SAMPLE_RETURN_ORDER);
              setOpenWarningModal(val);
            }}
            onDownload={() =>
              onDownload(
                DocumentSubType.SAMPLE_RETURN_ORDER,
                getSampleProductMappingDocument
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
            checkUpload={(value) =>
              setFileUploaded({
                ...fileUploaded,
                [DocumentSubType.SAMPLE_STOCK_INVENTORY]: value,
              })
            }
            docType={'Sample_Stock_Inventory'}
            isFileUploded={fileUploaded[DocumentSubType.SAMPLE_STOCK_INVENTORY]}
            containerStyles={{ width: 362 }}
            edit={true}
            fileSize_={fileSize[DocumentSubType.SAMPLE_STOCK_INVENTORY]}
            cancelUpload={cancelUpload}
            setCancelUpload={setCancelUpload}
            onDelete={(val) => {
              setWarningMessage(
                'Are you sure, want to remove sample stock inventory document'
              );
              onDelete(
                DocumentSubType.SAMPLE_STOCK_INVENTORY,
                `${DocumentSubType.SAMPLE_STOCK_INVENTORY}-${workspaceId}`,
                !val
              );
              setSelectedDoc(DocumentSubType.SAMPLE_STOCK_INVENTORY);
              setOpenWarningModal(val);
            }}
            onDownload={() =>
              onDownload(
                DocumentSubType.SAMPLE_STOCK_INVENTORY,
                getSampleProductMappingDocument
              )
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
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={renderWarningMessage}
        buttonText={'Remove'}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          handleDeleteDocument();
        }}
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
