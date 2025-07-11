import React from 'react';
import './generate-pdf-content.scss';
import { Text, View } from '../../common';
import { PNGS, SVGS } from '../../assets';

interface GeneratePDFContentProps {
  generatePdfApiResponse: any;
  onClose: () => void;
}

export const GeneratePDFContent: React.FC<GeneratePDFContentProps> = ({
  generatePdfApiResponse,
  onClose,
}) => {
  const handleShare = async () => {
    const pdfUrl = await generatePdfApiResponse?.data;
    const response = await fetch(pdfUrl);
    const blob = await response.blob();
    const file = new File([blob], 'product_cataloge.pdf', {
      type: 'application/pdf',
    });
    if (navigator?.canShare() && navigator?.canShare({ files: [file] })) {
      navigator.share({
        title: 'Product Catalogue',
        files: [file],
      });
    }
    onClose();
  };

  return (
    <View className="generate-pdf-content">
      {!generatePdfApiResponse?.isSuccess && (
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
      {!generatePdfApiResponse?.isLoading &&
        generatePdfApiResponse?.isSuccess &&
        generatePdfApiResponse?.data && (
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
                  {generatePdfApiResponse?.data}
                </Text>
                <View
                  className="generate-pdf-content-success-container-link-container-image"
                  onPress={() =>
                    navigator.clipboard.writeText(
                      generatePdfApiResponse?.data?.link ||
                        generatePdfApiResponse?.data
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
              </View>
              <View className="generate-pdf-content-success-container-link-btn font-semibold">
                Download
              </View>
              <View
                className="generate-pdf-content-success-container-link-btn font-semibold"
                onPress={handleShare}
              >
                Share
              </View>
            </View>
          </View>
        )}
    </View>
  );
};
