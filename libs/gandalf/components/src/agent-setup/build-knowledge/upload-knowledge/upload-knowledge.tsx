import React from 'react';
import { PNGS, SVGS } from '../../../assets';
import './upload-knowledge.scss';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import { FileCard } from '../file-card/file-card';
import { isEmpty } from 'lodash';
import { useUploadKnowledge } from './hooks/use-upload-knowledge';

interface UploadKnowledgeProps {
  onBackClick: () => void;
  updateS3Keys?: (keys: string[]) => void;
  upgradeKnowledge?: boolean;
}

export const UploadKnowledge: React.FC<UploadKnowledgeProps> = ({
  onBackClick,
  updateS3Keys,
  upgradeKnowledge = false,
}) => {
  const {
    deleteFile,
    files,
    filesUploading,
    handleFileChange,
    handleSelect,
    inputRef,
    uploadFilesToS3,
    viewFile,
  } = useUploadKnowledge({ upgradeKnowledge, updateS3Keys });
  return (
    <div className="upload-knowledge">
      <div className="upload-knowledge-container">
        <div className="upload-knowledge-wrapper">
          <div className="upload-knowledge-content">
            <img
              src={PNGS.UploadKnowledge}
              alt=""
              className="upload-knowledge-content-image"
            />
            <div className="upload-knowledge-content-text">
              <span className="upload-knowledge-content-text-heading primary-font-bold">
                {upgradeKnowledge ? 'Upgrade Knowledge' : 'Build Knowledge'}
              </span>
              <ul className="upload-knowledge-content-text-list">
                <li className="upload-knowledge-content-text-list-item">
                  Provide a file and we'll fetch all the text data inside.
                </li>
                <li className="upload-knowledge-content-text-list-item">
                  Supported format is text PDF and DOCX up to 45 MB size.
                </li>
                <li className="upload-knowledge-content-text-list-item">
                  Images and multiple text columns are not supported.
                </li>
              </ul>
            </div>
          </div>
          <div className="upload-knowledge-select" onClick={handleSelect}>
            <img
              src={SVGS.AddGradient}
              alt=""
              className="upload-knowledge-select-add"
            />
            <div className="upload-knowledge-select-text">
              <span className="upload-knowledge-select-text-heading primary-font-bold">
                Upload Files
              </span>
              <span className="upload-knowledge-select-text-subheading primary-font-regular">
                Tap to select files
              </span>
            </div>
          </div>
          <input
            type="file"
            ref={inputRef}
            onChange={handleFileChange}
            multiple
            accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv"
            style={{ display: 'none' }}
          />
        </div>
        {!isEmpty(files) && (
          <div className="upload-knowledge-files">
            <span className="upload-knowledge-files-heading primary-font-bold">
              Uploaded Files
            </span>
            {files.map((file, index) => {
              const formatFileSize = (bytes: number): string => {
                if (bytes < 1024) return `${bytes} B`;
                else if (bytes < 1024 * 1024)
                  return `${(bytes / 1024).toFixed(2)} KB`;
                else return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
              };
              const truncateFileName = (
                name: string,
                maxLength = 15
              ): string => {
                const lastDotIndex = name.lastIndexOf('.');
                if (lastDotIndex === -1 || lastDotIndex === 0) return name;

                const base = name.slice(0, lastDotIndex);
                const ext = name.slice(lastDotIndex);

                if (base.length <= maxLength) return name;

                const start = base.slice(0, maxLength - 3);
                const end = base.slice(-2);
                return `${start}...${end}${ext}`;
              };
              return (
                <FileCard
                  deleteFile={() => deleteFile(index)}
                  file={file}
                  fileName={truncateFileName(file.name)}
                  fileSize={formatFileSize(file.size)}
                  viewFile={viewFile}
                />
              );
            })}
          </div>
        )}
      </div>
      <div className="upload-knowledge-footer">
        <ZoButton
          onClick={onBackClick}
          label={'Back'}
          startIcon={<img src={SVGS.LeftArrowBlue} alt="" />}
          className="upload-knowledge-footer-back"
        />
        <ZoButton
          isLoading={filesUploading}
          onClick={uploadFilesToS3}
          disabled={isEmpty(files)}
          label={'Continue'}
          endIcon={<img src={SVGS.RightArrowIcon} alt="" />}
          className="upload-knowledge-footer-continue"
        />
      </div>
    </div>
  );
};
