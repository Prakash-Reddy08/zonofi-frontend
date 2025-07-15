import React from 'react';
import { PNGS, SVGS, GIFS } from '../../../assets';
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
    areFilesBeingFetched,
    deleteKnowledgeFile,
    downloadKnowledgeFile,
    goBack,
    handleFileChange,
    handleSelect,
    inputRef,
    knowledgeFiles,
    startAgentTraining,
    viewKnowledgeFile,
    onUseSampleFile,
    isTraining,
    trainingCompleted,
    closeTrainingDrawer,
    navigateToTestAgent,
  } = useUploadKnowledge({ upgradeKnowledge, updateS3Keys });

  return (
    <>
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
                    Supported format is text PDF, CSV, XLSX/XLS and DOCX.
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

          {/* Add the OR section and Use Sample File button when no files are uploaded */}
          {!areFilesBeingFetched && isEmpty(knowledgeFiles) && (
            <div className="upload-knowledge-or-section">
              <div className="upload-knowledge-or-divider">
                <span className="upload-knowledge-or-text primary-font-medium">
                  OR
                </span>
              </div>
              <div className="upload-knowledge-sample">
                <span className="upload-knowledge-sample-text primary-font-regular">
                  Use our sample file to test the flow. Click the "Use Sample
                  File" button below to add it.
                </span>
                <ZoButton
                  onClick={() => {
                    onUseSampleFile();
                  }}
                  label="Use Sample File"
                  className="upload-knowledge-sample-button"
                />
              </div>
            </div>
          )}

          {!isEmpty(knowledgeFiles) && (
            <div className="upload-knowledge-files">
              <span className="upload-knowledge-files-heading primary-font-bold">
                Uploaded Files
              </span>
              {areFilesBeingFetched ? (
                <div className="upload-knowledge-files-loading">
                  <span className="upload-knowledge-files-loading-loader"></span>
                </div>
              ) : (
                knowledgeFiles?.map((file, index) => {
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
                      key={index}
                      deleteFile={() => deleteKnowledgeFile(file?.id)}
                      downloadFile={() => downloadKnowledgeFile(file?.id)}
                      fileName={truncateFileName(file.name)}
                      viewFile={() => viewKnowledgeFile(file?.id)}
                    />
                  );
                })
              )}
            </div>
          )}
        </div>
        <div className="upload-knowledge-footer">
          <ZoButton
            onClick={upgradeKnowledge ? goBack : onBackClick}
            label={'Back'}
            startIcon={<img src={SVGS.LeftArrowBlue} alt="" />}
            className="upload-knowledge-footer-back"
          />
          <ZoButton
            onClick={startAgentTraining}
            disabled={isEmpty(knowledgeFiles)}
            label={'Upload & Train the Agent'}
            endIcon={
              isEmpty(knowledgeFiles) ? null : (
                <img src={SVGS.RightArrowIcon} alt="" />
              )
            }
            className="upload-knowledge-footer-continue"
          />
        </div>
      </div>

      {/* Training Drawer */}
      {isTraining && (
        <div className="upload-knowledge-training-overlay">
          <div className="upload-knowledge-training-drawer">
            {!trainingCompleted ? (
              <div className="upload-knowledge-training-content">
                <img
                  src={GIFS.EducationalRobot}
                  alt=""
                  className="upload-knowledge-training-image"
                />
                <span className="upload-knowledge-training-heading primary-font-bold">
                  Agent is getting trained...
                </span>
              </div>
            ) : (
              <div className="upload-knowledge-training-content">
                <img
                  src={GIFS.ExcitedRobot}
                  alt=""
                  className="upload-knowledge-training-image"
                />
                <div className="upload-knowledge-training-text">
                  <span className="upload-knowledge-training-ready-heading primary-font-bold">
                    Agent is ready to test.
                  </span>
                </div>
                <ZoButton
                  onClick={navigateToTestAgent}
                  label="Test Your Agent"
                  endIcon={<img src={SVGS.RightArrowIcon} alt="" />}
                  className="upload-knowledge-training-test-button"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
