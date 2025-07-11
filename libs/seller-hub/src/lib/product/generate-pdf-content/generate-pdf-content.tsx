import React, { useState } from 'react';
import './generate-pdf-content.scss';
import { Text, View } from '../../common';
import { PNGS, SVGS } from '../../assets';
import { CommonModal } from '../../components';
import { ShareOptions } from '../share-options';

interface GeneratePDFContentProps {
  generatePdfApiResponse: any;
  onClose: () => void;
}

export const GeneratePDFContent: React.FC<GeneratePDFContentProps> = ({
  generatePdfApiResponse,
  onClose,
}) => {
  const [showShare, setShowShare] = useState<boolean>(false);
  return (
    <>
      <View className="generate-pdf-content">
        {generatePdfApiResponse?.isLoading && (
          <View className="generate-pdf-content-loading-container">
            <View className="generate-pdf-content-loading-container-image">
              <img
                src={PNGS.LoadingSandTimer}
                alt="generating-pdf-loading-indicator"
                width={197}
                height={197}
              />
            </View>
            <View className="generate-pdf-content-loading-container-info">
              <Text className="generate-pdf-content-loading-container-info-title font-semibold">
                PDF in Generating...
              </Text>
              <Text className="generate-pdf-content-loading-container-info-description font-semibold">
                Pdf is generating please wait for sometime...
              </Text>
            </View>
          </View>
        )}
        {true /*!generatePdfApiResponse?.isLoading &&
          generatePdfApiResponse?.isSuccess*/ && (
          <View className="generate-pdf-content-success-container">
            <View className="generate-pdf-content-success-container-image">
              <img
                src={SVGS.SuccesIcon}
                alt="generate-pdf-response-success"
                width={120}
                height={120}
              />
            </View>
            <View className="generate-pdf-content-success-container-info">
              <Text className="generate-pdf-content-success-container-info-title font-semibold">
                PDF has been Generated Successfully!
              </Text>
              <Text className="generate-pdf-content-success-container-info-description font-regular">
                Pdf Generated successfully, download to view the contents
              </Text>
            </View>
            <View className="generate-pdf-content-success-container-link">
              <View className="generate-pdf-content-success-container-link-container font-regular">
                <Text className="generate-pdf-content-success-container-link-container-link">
                  {generatePdfApiResponse?.data?.link || 'https://example.com'}
                </Text>
                <View
                  className="generate-pdf-content-success-container-link-container-image"
                  onPress={() =>
                    navigator.clipboard.writeText(
                      generatePdfApiResponse?.data?.link ||
                        'https://example.com'
                    )
                  }
                >
                  <img
                    src={SVGS.CopyIcon}
                    alt="copy link button"
                    width={20}
                    height={20}
                  />
                </View>
                <View className="generate-pdf-content-success-container-link-container-divider" />
                <View
                  className="generate-pdf-content-success-container-link-container-image"
                  onPress={async () => {
                    const shareOptions: ShareData = {
                      title: 'ProductCatalogue',
                      url: 'https://bkacontent.com/wp-content/uploads/2016/06/Depositphotos_31146757_l-2015.webp',
                    };
                    try {
                      alert(`can share : ${navigator.canShare(shareOptions)}`);
                      const shareResponse = await navigator.share(shareOptions);
                      alert(`received response : ${shareResponse}`);
                    } catch (e) {
                      alert(`error : ${e}`);
                    }
                  }}
                >
                  <img
                    src={SVGS.Share}
                    alt="share link button"
                    width={20}
                    height={20}
                  />
                </View>
              </View>
              <View className="generate-pdf-content-success-container-link-download font-semibold">
                Download
              </View>
            </View>
          </View>
        )}
      </View>
      <CommonModal
        isVisible={showShare}
        onClose={() => setShowShare(false)}
        modalContainerStyles={{
          borderRadius: 0,
        }}
        children={<ShareOptions whatsAppLink="" />}
      />
    </>
  );
};
