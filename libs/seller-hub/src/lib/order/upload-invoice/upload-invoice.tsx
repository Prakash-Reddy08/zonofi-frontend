import React from 'react';
import './upload-invoice.scss';
import { Text, View } from '../../common';
import { SVGS } from '../../assets';
import { FileUploadOutput } from '@zonofi/common';

interface UploadProps {
  files: FileUploadOutput[];
  onUpload: () => Promise<void>;
}

export const UploadInvoice: React.FC<UploadProps> = ({ files, onUpload }) => {
  return (
    <View className="upload-invoice-container">
      <View className="upload-invoice-container-header">
        <Text className="upload-invoice-container-header-text font-semibold">
          INVOICE DOCUMENT
        </Text>
        <Text className="upload-invoice-container-header-description font-regular">
          Upload your invoice receipts. We accept JPG, PDF, PNG upto 5MB{' '}
        </Text>
      </View>
      <View className="upload-invoice-container-uploaded">
        <View
          className="upload-invoice-container-uploaded-area"
          onPress={async () =>
            onUpload()
              ?.then((res) => console.log('clicked on upload : ', res))
              .catch((err) =>
                console.log(
                  'got error while listening to getDocumentAsycn : ',
                  err
                )
              )
          }
        >
          <View className="upload-invoice-container-uploaded-area-content">
            <View className="upload-invoice-container-uploaded-area-content-icon">
              <img
                src={SVGS.UploadFile}
                alt="upload-invoice-file-icon"
                width={24}
                height={24}
              />
            </View>
            <Text className="upload-invoice-container-uploaded-area-content-text font-regular">
              Upload
            </Text>
          </View>
          {/* <input
            type="file"
            ref={inputRef}
            onChange={(e) => {
              handleFileChange(e);
              handleUpload(e);
            }}
            multiple
            accept=".pdf,.png,.jpg"
            style={{ display: 'none' }}
          /> */}
        </View>
        {files && files?.length > 0 && (
          <View className="upload-invoice-container-uploaded-files">
            {files.map((file, index) => {
              return (
                <View
                  key={`${file?.name}-${index}`}
                  className="upload-invoice-container-uploaded-files-file"
                >
                  <View className="upload-invoice-container-uploaded-files-file-name">
                    <View className="upload-invoice-container-uploaded-files-file-name-icon">
                      <img
                        src={SVGS.FileUploadImg}
                        alt=""
                        width={16}
                        height={16}
                      />
                    </View>
                    <Text className="upload-invoice-container-uploaded-files-file-name-text font-regular">
                      {file.name}
                    </Text>
                  </View>
                  <View className="upload-invoice-container-uploaded-files-file-options">
                    <img src={SVGS.KebabMenu} alt="" width={16} height={16} />
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
};
