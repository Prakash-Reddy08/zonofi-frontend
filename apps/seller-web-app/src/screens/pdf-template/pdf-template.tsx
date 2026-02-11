import React, { useEffect, useState } from 'react';
import './pdf-template.scss';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { KebabMenu, ZoButton, ZoInputText } from '@zonofi/zo-components';

import { useNavigate } from 'react-router-dom';

import { usePdfTemplate } from './usePdfTemplate';
import {
  FileRenameModal,
  HtmlTemplateContainer,
  SelectPdfTemplateDrawer,
} from '@zonofi/seller-components';
import { invoiceDynamicParams } from './constants';
import { triggerToastMessage } from '@zonofi/seller-design-system';

export interface DynamicParamNode {
  key: string;
  label: string;
  children?: DynamicParamNode[];
}
const matches = (
  node: DynamicParamNode,
  search: string,
  path: string
): boolean => {
  if (!search) return true;

  const text = `${node.label} ${node.key} ${path}`.toLowerCase();
  if (text.includes(search.toLowerCase())) return true;

  return node.children?.some((child) =>
    matches(child, search, `${path}.${child.key}`)
  );
};
const TreeNode: React.FC<{
  node: DynamicParamNode;
  parentPath?: string;
  search: string;
  copiedPath: string | null;
  setCopiedPath: (path: string) => void;
  level?: number;
}> = ({
  node,
  parentPath = '',
  search,
  copiedPath,
  setCopiedPath,
  level = 0,
}) => {
  const fullPath = parentPath ? `${parentPath}.${node.key}` : node.key;
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;

  if (!matches(node, search, fullPath)) return null;

  const onCopy = () => {
    navigator.clipboard.writeText(fullPath);
    setCopiedPath(fullPath);
    triggerToastMessage({
      message: 'Copied to clipboard',
      type: 'success',
    });
    setTimeout(() => setCopiedPath(null), 1200);
  };

  return (
    <div
      style={{
        paddingLeft: level === 0 ? 0 : '12px',
      }}
    >
      <div className="tree-row">
        <span
          className={`tree-label ${level === 0 ? 'primary-font-semibold' : 'primary-font-regular child-label'} seller-font-size-regular`}
        >
          {node.label}
        </span>

        {!hasChildren &&
          (copiedPath === fullPath ? (
            <SHARED_SVGS.ApprovalIcon width={16} height={16} />
          ) : (
            <img
              src={SHARED_SVGS.CopyGrey}
              onClick={onCopy}
              width={16}
              height={16}
              className="pdf-template-dynamic-param-copy-icon"
            />
          ))}
      </div>

      {hasChildren &&
        node.children!.map((child) => (
          <TreeNode
            key={child.key}
            node={child}
            parentPath={fullPath}
            search={search}
            copiedPath={copiedPath}
            setCopiedPath={setCopiedPath}
            level={level + 1}
          />
        ))}
    </div>
  );
};

const InvoicePreviewHeader = ({
  activeTemplate,
  setIsSelectPdfDrawerOpen,
}: {
  activeTemplate: any;
  setIsSelectPdfDrawerOpen: (flag: boolean) => void;
}) => {
  return (
    <div className="invoice-preview-header">
      {/* Left Section */}
      <div className="invoice-preview-header-left">
        <img
          src={SHARED_SVGS.PdfIcon}
          alt="pdf"
          width={40}
          height={40}
          className="invoice-preview-header-left-icon"
        />

        <div className="invoice-preview-header-left-text">
          <div className="title">Invoice Preview</div>
          <div className="subtitle">
            Selected Invoice {activeTemplate?.id || activeTemplate?.name || ''}
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="invoice-preview-header-right">
        <button className="refresh-btn">
          <img
            src={SHARED_SVGS.RefreshIconCampaign}
            alt="refresh"
            width={18}
            height={18}
          />
          Refresh
        </button>

        <button
          onClick={() => setIsSelectPdfDrawerOpen(true)}
          className="change-btn"
        >
          Change Invoice
        </button>
      </div>
    </div>
  );
};

export const PdfTemplate: React.FC = () => {
  const [isSelectPdfDrawerOpen, setIsSelectPdfDrawerOpen] = useState(false);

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
    copiedPath,
    setCopiedPath,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    selectedDocumentNumber,
    setSelectedDocumentNumber,
    handleDocumentNumberSelected,
    isPreviewLoading,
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
        <InvoicePreviewHeader
          activeTemplate={activeTemplate}
          setIsSelectPdfDrawerOpen={setIsSelectPdfDrawerOpen}
        />
        {isPreviewLoading ? (
          // Todo: to keep an overlay with loading icon
          <div>hi</div>
        ) : activeTemplate?.url || selectedDocumentNumber ? (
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
      {activeTemplate?.name?.toLowerCase().includes('invoice') &&
        !activeTemplate?.isDefault && (
          <div className="template-container-dynamic-params">
            <div
              className="template-container-dynamic-params-header-container"
              style={{
                padding: showSearch ? '9px 16px' : '16px',
              }}
            >
              {showSearch ? (
                <ZoInputText
                  name="search"
                  onBlur={() => {}}
                  inputFieldProps={{
                    placeholder: 'Search',
                    value: search,
                    onChange: (e) => {
                      setSearch(e.target.value);
                    },
                    autoFocus: true,
                  }}
                  inputStyles={{
                    height: '38px',
                  }}
                  focusInput
                  startAdornment={
                    <img src={SHARED_SVGS.searchIcon} alt="search" />
                  }
                  endAdornment={
                    <img
                      src={SHARED_SVGS.CloseCrossIcon}
                      alt="close"
                      onClick={() => setShowSearch(false)}
                      style={{ cursor: 'pointer' }}
                    />
                  }
                />
              ) : (
                <>
                  <div className="template-container-dynamic-params-header-container-title primary-font-semibold seller-font-size-medium">
                    <img src={SHARED_SVGS.Filter} alt="dynamicParamIcon" />{' '}
                    Dynamic Params
                  </div>
                  <img
                    src={SHARED_SVGS.searchIcon}
                    alt="search"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowSearch(true)}
                  />
                </>
              )}
            </div>
            <div className="template-container-dynamic-params-list">
              {invoiceDynamicParams.map((node) => (
                <TreeNode
                  key={node.key}
                  node={node}
                  search={search}
                  copiedPath={copiedPath}
                  setCopiedPath={setCopiedPath}
                />
              ))}
            </div>
          </div>
        )}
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
      <SelectPdfTemplateDrawer
        open={isSelectPdfDrawerOpen}
        onClose={() => setIsSelectPdfDrawerOpen(false)}
        onSelectDocumentNumber={handleDocumentNumberSelected}
        isFetchingDocument={isPreviewLoading}
        selectedDocumentNumber={selectedDocumentNumber}
      />
    </div>
  );
};
