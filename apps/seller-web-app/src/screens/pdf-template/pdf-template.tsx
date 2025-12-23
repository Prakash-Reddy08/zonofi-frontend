import React from 'react';
import './pdf-template.scss';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { KebabMenu, ZoButton } from '@zonofi/zo-components';

import { useNavigate } from 'react-router-dom';

import { usePdfTemplate } from './usePdfTemplate';
import {
  FileRenameModal,
  HtmlTemplateContainer,
} from '@zonofi/seller-components';

export const PdfTemplate: React.FC = () => {
  const {
    items,
    isDropdownOpen,
    setIsDropdownOpen,
    dropdownOptions,
    setActiveSelection,
    handleUploadFile,
    setActiveTemplate,
    activeTemplate,
    content,
    setContent,
    downloadHtml,
    handleZoFileDelete,
    renameModal,
    setRenameModal,
    renameInput,
    setRenameInput,
    handleRenameFileName,
    fetchTEmplateFolderRes,
    uploadRef,
    openMenuId,
    setOpenMenuId,
    handleSave,
  } = usePdfTemplate();
  const navigate = useNavigate();
  return (
    <div className="pdf-template-container">
      <div className="pdf-template-container-left">
        <div className="pdf-template-container-left-container">
          <div className="pdf-template-container-left-container-arrow">
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt="arrow"
              className="pdf-template-container-left-container-arrow-img"
              onClick={() => {
                navigate(ALL_ROUTES.FILE_MANAGER.path);
              }}
              width={24}
            />
            <span className="pdf-template-container-left-container-arrow-text primary-font-semibold">
              PDF Templates
            </span>
          </div>
          <span ref={uploadRef}>
            <ZoButton
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen);
              }}
              className="upload-file-container"
              label="Upload"
              size="small"
              shape="rounded"
              startIcon={<img src={SHARED_SVGS.UploadWhiteIcon} alt="" />}
            />
          </span>
          {isDropdownOpen && (
            <div className="pdf-template-dropdown-options">
              {dropdownOptions?.map((option) => (
                <div
                  key={option.value}
                  className="dropdown-option primary-font-regular"
                  onClick={() => {
                    setActiveSelection((prev) => {
                      return option;
                    });

                    handleUploadFile();
                    //  handleDropdownSelect(option.value)
                  }}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="default-template-container">
          <span className="default-template-container-title primary-font-semibold">
            Default Templates
          </span>
          {(fetchTEmplateFolderRes?.data?.data?.defaultFiles?.length || 0) ===
            0 && (
            <span className="default-template-container-empty primary-font-regular">
              No Default Template
            </span>
          )}
          <div className="default-template-container-list">
            {fetchTEmplateFolderRes?.data?.data?.defaultFiles?.map((each) => (
              <div
                key={each?.id}
                className="default-template-container-list-each"
              >
                <div className="default-template-container-list-each-con">
                  <img
                    src={SHARED_SVGS.htmlIcon}
                    alt="htmlIcon"
                    className="default-template-container-list-each-con-img"
                  />
                  <span
                    className="default-template-container-list-each-con-name primary-font-regular"
                    onClick={() => {
                      setActiveTemplate({ ...each, isDefault: true });
                    }}
                  >
                    {each?.name}
                  </span>
                </div>
                <div
                  className={`default-template-container-list-each-icon ${openMenuId === each?.id ? 'active-id' : ''}`}
                >
                  <KebabMenu
                    options={[
                      {
                        icon: SHARED_SVGS.CloneIcon,
                        text: 'Clone',
                        onClick: () => {
                          console.log('actvateClone');
                          setActiveTemplate((prev) => ({
                            ...each,
                            isDefault: true,
                          }));
                          handleSave();
                        },
                        fontColor: 'black',
                      },
                    ]}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    onOpen={() => setOpenMenuId(each.id)}
                    onClose={() => setOpenMenuId(null)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="custom-template-container">
          <span className="custom-template-container-title primary-font-semibold">
            Your Templates
          </span>
          {(fetchTEmplateFolderRes?.data?.data?.files?.length || 0) === 0 && (
            <span className="custom-template-container-description primary-font-regular">
              No PDF templates uploaded.Upload HTML templates to start
              generating PDFs
            </span>
          )}
          <div className="default-template-container-list">
            {fetchTEmplateFolderRes?.data?.data?.files?.map((each) => (
              <div
                key={each?.id}
                className="default-template-container-list-each"
                onClick={() => {
                  setActiveTemplate({ ...each, isDefault: false });
                }}
              >
                <div className="default-template-container-list-each-con">
                  <img
                    src={SHARED_SVGS.customHtmlIcon}
                    alt="htmlIcon"
                    className="default-template-container-list-each-con-img"
                  />
                  <span className="default-template-container-list-each-con-name primary-font-regular">
                    {each?.name}
                  </span>
                </div>
                <div
                  className={`default-template-container-list-each-icon ${openMenuId === each?.id ? 'active-id' : ''}`}
                >
                  <KebabMenu
                    options={[
                      {
                        icon: SHARED_SVGS.Rename,
                        text: 'Rename',
                        onClick: () => {
                          setRenameModal(true);
                        },
                        fontColor: 'black',
                      },
                      {
                        icon: SHARED_SVGS.Download,
                        text: 'Download',
                        onClick: () => {
                          downloadHtml();
                        },
                        fontColor: 'black',
                      },
                      {
                        icon: SHARED_SVGS.DeleteIcon,
                        text: 'Delete',
                        onClick: () => {
                          handleZoFileDelete(each?.id);
                        },
                        fontColor: 'red',
                      },
                    ]}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    onOpen={() => setOpenMenuId(each.id)}
                    onClose={() => setOpenMenuId(null)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="template-container-body">
        {activeTemplate?.url ? (
          <HtmlTemplateContainer
            activeTemplate={activeTemplate}
            content={content}
            setContent={setContent}
            handleSave={handleSave}
          />
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
            }}
          >
            <div className="template-container-body-empty">
              <img
                src={SHARED_SVGS.htmlIcon}
                alt="htmlIcon"
                width={40}
                height={40}
                className="template-container-body-empty-img"
              />
              <span className="template-container-body-empty-title primary-font-semibold">
                No templates selected
              </span>
              <span className="template-container-body-empty-description primary-font-regular">
                Pick a template from the list to view or edit it
              </span>
            </div>
          </div>
        )}
      </div>
      <FileRenameModal
        fileName={activeTemplate?.name}
        onClose={() => {
          setRenameModal(false);
        }}
        onRename={() => {
          handleRenameFileName();
        }}
        open={renameModal}
        renameInput={renameInput}
        setRenameInput={setRenameInput}
      />
    </div>
  );
};
