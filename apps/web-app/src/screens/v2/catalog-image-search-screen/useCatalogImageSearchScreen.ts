import { getDocumentAsync } from '@zonofi/shared';
import {
  getCustomerInvite,
  useParseImageToProductsMutation,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import { useEffect, useState } from 'react';

export const useCatalogImageSearchScreen = () => {
  const navigate = useNavigate();

  const inviteData = useAppSelector(getCustomerInvite);
  const sellerWorkspaceId = inviteData?.seller?.workspaceId;

  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(1);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [uploadedImage, setUploadedImage] = useState<any>();

  const [parseFileAPI, parseFileAPIResponse] =
    useParseImageToProductsMutation();

  const onBack = () => {
    navigate(WEBROUTES.CATALOGUE);
  };

  const goBackToSearch = () => {
    setShowResult(false);
  };

  const onOpenUpload = () => {
    getDocumentAsync({ type: 'image/*' }).then((result) => {
      console.log(result);
      setUploadedFile(result?.output[0]?.file);
      const file = result?.output[0]?.file;
      if (file && file.type.startsWith('image/')) {
        // Check if it's an image file
        const reader = new FileReader();

        reader.onload = () => {
          setUploadedImage(reader?.result); // Set the image source to the FileReader result
        };

        reader.readAsDataURL(file); // Read the file as a data URL
      } else {
        alert('Please select a valid image file.');
      }
    });
  };

  useEffect(() => {
    if (uploadedFile && uploadedImage) {
      const formData = new FormData();
      formData.append('file', uploadedFile);
      parseFileAPI({
        sellerWorkspaceId,
        body: formData,
        workspaceId: sellerWorkspaceId,
      });
    }
  }, [uploadedFile, uploadedImage]);

  useEffect(() => {
    if (parseFileAPIResponse?.isSuccess) {
      console.log('parseFileAPIResponse?.data: ', parseFileAPIResponse?.data);
      setShowResult(true);
    }
  }, [parseFileAPIResponse]);

  console.log('uploaded file: ', uploadedFile);

  return {
    onBack,
    uploadedFile,
    uploadedImage,
    onOpenUpload,
    selectedOption,
    setSelectedOption,
    parseFileAPIResponse,
    showResult,
    setShowResult,
    goBackToSearch,
  };
};
