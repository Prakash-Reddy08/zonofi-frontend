import {
  AddProductGroupModalRef,
  FullScreenModalWrapperHandle,
  ImageCropModal,
  UploadFile,
} from '@zonofi/zono-app';
import React from 'react';
import { AddProductMediaModal } from './add-product-media-modal';
import { CfaSelectionModal } from './cfa-selection-modal';
import { HeadDivisionSelectionModal } from './head-division-selection-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ImageActionModal } from './image-action-modal';
import { PhotoProps } from './type';
import { CategorySelectionModal } from './category-selection-modal';

interface AddProductGroupModalProps {
  onMediaUpload: (
    imgs: UploadFile[],
    isAppend: boolean,
    currentIndex: string | null,
  ) => void;
  galleryImgs: PhotoProps[];
  actionImgId: string;
  resetActionImgId: () => void;
  cropImgs: UploadFile[];
  currentCropImgId?: string | null;
  onSubmitCropImage: (media: UploadFile[]) => void;
}

export const AddProductGroupModal = React.forwardRef<
  AddProductGroupModalRef,
  AddProductGroupModalProps
>((props, ref) => {
  const {
    onMediaUpload,
    cropImgs,
    galleryImgs,
    actionImgId,
    resetActionImgId,
    currentCropImgId,
    onSubmitCropImage,
  } = props;

  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const categorySelectionModalRef = React.useRef<BottomSheetModal>(null);
  const cfaSelectionModalRef = React.useRef<BottomSheetModal>(null);
  const divisionSelectModalRef = React.useRef<BottomSheetModal>(null);
  const imageActionModalRef = React.useRef<BottomSheetModal>(null);
  const imageCropModalRef = React.useRef<FullScreenModalWrapperHandle>(null);

  React.useImperativeHandle(ref, () => ({
    onOpenAddProductModal: () => addProductModalRef.current?.present(),
    onOpenCategoryModal: () => categorySelectionModalRef.current?.present(),
    onOpenCfaSelectionModal: () => cfaSelectionModalRef.current?.present(),
    onOpenDivisionSelectModal: () => divisionSelectModalRef.current?.present(),
    onOpenImageActionModal: () => imageActionModalRef.current?.present(),
    onOpenCropImageModal: () => imageCropModalRef.current?.present(),
  }));

  return (
    <React.Fragment>
      <AddProductMediaModal
        key={'add-product-media-modal'}
        ref={addProductModalRef}
        onMediaUpload={onMediaUpload}
        galleryImgs={galleryImgs}
      />
      <CategorySelectionModal
        key={'category-selection-modal'}
        ref={categorySelectionModalRef}
      />
      <CfaSelectionModal
        key={'cfa-selection-modal'}
        ref={cfaSelectionModalRef}
      />
      <HeadDivisionSelectionModal
        key={'head-division-selection-modal'}
        ref={divisionSelectModalRef}
      />
      <ImageActionModal
        key={'img-action-modal'}
        ref={imageActionModalRef}
        imageId={actionImgId}
        resetImageId={resetActionImgId}
      />
      <ImageCropModal
        key={'img-crop-modal'}
        ref={imageCropModalRef}
        media={cropImgs}
        currentMediaId={currentCropImgId}
        onSubmit={onSubmitCropImage}
      />
    </React.Fragment>
  );
});
