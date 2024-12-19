import React, { useEffect, useState } from 'react';
import './catalog-image-search-screen.scss';
import { useNavigate } from 'react-router';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import { SVGS } from '@zonofi/zono-money-design-system';
import { getDocumentAsync } from '@zonofi/shared';
import {
  getCustomerInvite,
  useParseFileMutation,
} from '@zonofi/zono-money-store';
import axios from 'axios';

export const CatalogImageSearchScreen: React.FC = () => {
  const navigate = useNavigate();

  const inviteData = useAppSelector(getCustomerInvite);
  const sellerWorkspaceId = inviteData?.seller?.workspaceId;

  const [selectedOption, setSelectedOption] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [uploadedImage, setUploadedImage] = useState<any>();

  const [parseFileAPI, parseFileAPIResponse] = useParseFileMutation();

  const onBack = () => {
    navigate(WEBROUTES.CATALOGUE_V2);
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
      });
    }
  }, [uploadedFile, uploadedImage]);

  useEffect(() => {
    if (parseFileAPIResponse?.isSuccess) {
      console.log('parseFileAPIResponse?.data: ', parseFileAPIResponse?.data);
    }
  }, [parseFileAPIResponse]);

  console.log('uploaded file: ', uploadedFile);

  return (
    <div className="catalog-image-search-container">
      <div className="catalog-image-search font-primary">
        <div className="catalog-image-search-header">
          <div className="catalog-image-search-header-btn" onClick={onBack}>
            ZoAi
          </div>
        </div>

        <div className="catalog-image-search-body">
          {uploadedFile && uploadedImage ? (
            <div className="catalog-image-search-body-preview-container">
              <img
                src={uploadedImage}
                className="catalog-image-search-body-preview"
              />
            </div>
          ) : (
            <>
              <img src={SVGS.ImageUploadCharacter} />
              <span className="font-primary-semibold">
                Search with your photos
              </span>
              <span>Find similar products</span>
              <div className="catalog-image-search-body-upload-btn">
                <span className=" font-primary-semibold" onClick={onOpenUpload}>
                  Upload Photo
                </span>
              </div>
            </>
          )}
        </div>

        <div className="catalog-image-search-footer font-primary-semibold">
          <div className="catalog-image-search-footer-option">
            <span>Scan Image</span>
          </div>
          <div className="catalog-image-search-footer-option">
            <span>Upload Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};
