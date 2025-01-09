import React, { useState } from 'react';
import './creatable-folder-select.scss';
import { useOuterClick } from '@zonofi/communication-chats-stack';
import { SHARED_SVGS } from '@zonofi/shared';
import { CreateFolder } from '../../components/create-folder';
import { Tooltip } from '@mui/material';
import { Folder } from '@zonofi/seller-rtk-store';
import { getFolderPath } from '../utils';

export interface IFolderOption {
  label: string;
  value: string;
  isParent?: boolean;
  children?: IFolderOption[];
  level: number;
}

interface CreatableFolderSelectProps {
  options: IFolderOption[];
  selectedOption?: IFolderOption;
  onOptionSelected: (option: IFolderOption) => void;
  onCreateOption: (
    newOptionLabel: string,
    createFolderUnderId: string
  ) => Promise<void>;
  placeholder?: string;
  className?: string;
  label: string;
  isCreatingFolder?: boolean;
  onClearSelection: () => void;
  disableFolderOption: boolean;
  allFolders: Folder[];
}

const RenderFolder: React.FC<{
  folder: IFolderOption;
  expandedFolders: Set<string>;
  createFolderUnderId: string;
  isCreatingFolder: boolean | undefined;
  toggleFolder: (folderId: string) => void;
  handleOptionSelect: (option: IFolderOption) => void;
  handleCreateOption: (folderName: string) => void;
  setCreateFolderUnderId: (id: string) => void;
  selectedFolderId?: string;
}> = ({
  folder,
  expandedFolders,
  createFolderUnderId,
  isCreatingFolder,
  toggleFolder,
  handleOptionSelect,
  handleCreateOption,
  setCreateFolderUnderId,
  selectedFolderId,
}) => {
  const isExpanded = expandedFolders.has(folder.value);
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseOver = (e: React.MouseEvent) => {
    const target = e.currentTarget as HTMLElement;
    if (target.contains(e.relatedTarget as Node)) return;
    setIsHovered(true);
  };

  const handleMouseOut = (e: React.MouseEvent) => {
    const target = e.currentTarget as HTMLElement;
    if (target.contains(e.relatedTarget as Node)) return;
    setIsHovered(false);
  };
  return (
    <div key={folder.value} className="folder-option primary-font-regular">
      <div
        className={`folder-toggle ${
          selectedFolderId === folder.value ? 'selected' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFolder(folder.value);
        }}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        {folder.children && folder.children.length > 0 && (
          <span className={`caret ${isExpanded ? 'open' : ''}`}>
            <img
              src={SHARED_SVGS.CaretDownIcon}
              height={'20px'}
              width={'20px'}
              alt="Toggle"
            />
          </span>
        )}
        <span
          className="folder-label primary-font-regular"
          onClick={(e) => {
            e.stopPropagation();
            handleOptionSelect(folder);
          }}
        >
          {folder.label}
        </span>
        {isHovered && (
          <Tooltip title="Create New Sub Folder">
            <span
              className="create-subfolder"
              style={{
                visibility:
                  folder.level < 5 && isHovered ? 'visible' : 'hidden',
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!isExpanded) toggleFolder(folder.value);
                setCreateFolderUnderId(folder.value);
              }}
            >
              <div className="svg">
                <img src={SHARED_SVGS.PlusIconBlack} alt="" />
              </div>
            </span>
          </Tooltip>
        )}
      </div>

      {isExpanded && (
        <div className="child-folders">
          {createFolderUnderId === folder.value && (
            <div className="folder-option primary-font-regular">
              <CreateFolder
                isLoading={isCreatingFolder || false}
                onAddFolder={(folderName) => {
                  handleCreateOption(folderName);
                }}
                onCancel={() => {
                  setCreateFolderUnderId('');
                }}
              />
            </div>
          )}
          {(folder.children || []).map((child) => (
            <RenderFolder
              key={child.value}
              folder={child}
              expandedFolders={expandedFolders}
              createFolderUnderId={createFolderUnderId}
              isCreatingFolder={isCreatingFolder}
              toggleFolder={toggleFolder}
              handleOptionSelect={handleOptionSelect}
              handleCreateOption={handleCreateOption}
              setCreateFolderUnderId={setCreateFolderUnderId}
              selectedFolderId={selectedFolderId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const CreatableFolderSelect: React.FC<CreatableFolderSelectProps> = ({
  options,
  selectedOption,
  onOptionSelected,
  onCreateOption,
  isCreatingFolder,
  placeholder,
  className,
  label,
  onClearSelection,
  disableFolderOption,
  allFolders,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set()
  );
  //   const [searchInput, setSearchInput] = useState(selectedOption?.label || '');
  const [createFolderUnderId, setCreateFolderUnderId] = useState('');
  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.folder-dropdown')) return;
    setIsOpen(false);
    setExpandedFolders(new Set());
  });

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  //   useEffect(() => {
  //     if (selectedOption) {
  //       setSearchInput(selectedOption.label);
  //     }
  //   }, [selectedOption]);
  const handleOptionSelect = (option: IFolderOption) => {
    setIsOpen(false);
    setExpandedFolders(new Set());
    setCreateFolderUnderId('');
    const fullPath = getFolderPath(option.value, allFolders);
    onOptionSelected({ ...option, label: fullPath });
    // setSearchInput(fullPath);
  };

  //   const filteredOptions = useMemo(() => {
  //     if (!searchInput) return options;

  //     const searchLower = searchInput.toLowerCase();

  //     const filterFolders = (folder: IFolderOption): IFolderOption | null => {
  //       const matchesFolder = folder.label.toLowerCase().includes(searchLower);

  //       const filteredChildren = folder.children
  //         ? folder.children.map(filterFolders).filter((child) => child !== null)
  //         : [];

  //       if (matchesFolder || filteredChildren.length > 0) {
  //         return {
  //           ...folder,
  //           children: filteredChildren,
  //         };
  //       }
  //       return null;
  //     };

  //     return options
  //       .map(filterFolders)
  //       .filter((folder) => folder !== null) as IFolderOption[];
  //   }, [options, searchInput]);

  const handleCreateOption = async (folderName: string) => {
    if (onCreateOption && folderName.trim()) {
      await onCreateOption(folderName.trim(), createFolderUnderId);
      //   setSearchInput('');
      setCreateFolderUnderId('');
    }
  };

  return (
    <div
      ref={dropdownRef}
      className={`folder-dropdown ${className || ''} ${isOpen ? 'open' : ''}`}
    >
      <div className="dropdown-label primary-font-regular">{label}</div>
      <div
        className={`dropdown-toggle ${
          disableFolderOption ? 'disable-dropdown-input' : ''
        }`}
        onClick={() => {
          if (disableFolderOption) return;
          toggleDropdown();
        }}
      >
        <div
          className="dropdown-input primary-font-regular"
          //   value={searchInput}
        >
          {selectedOption?.label || ''}
        </div>
        <div className="right-icon">
          {/* {!disableFolderOption &&
            selectedOption?.label &&
            selectedOption.value && (
              <span
                className="close-icon"
                onClick={() => {
                  //   setSearchInput('');
                  onClearSelection();
                }}
              >
                <img
                  src={SHARED_SVGS.CloseRed}
                  width={'16px'}
                  height={'16px'}
                  alt=""
                />
              </span>
            )} */}
          <span className={`caret ${isOpen ? 'open' : ''}`}>
            <img
              src={SHARED_SVGS.ArrowDownDark}
              width={'20px'}
              height={'20px'}
              alt=""
            />
          </span>
        </div>
      </div>
      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <RenderFolder
              key={option.value}
              folder={option}
              expandedFolders={expandedFolders}
              createFolderUnderId={createFolderUnderId}
              isCreatingFolder={isCreatingFolder}
              toggleFolder={toggleFolder}
              handleOptionSelect={handleOptionSelect}
              handleCreateOption={handleCreateOption}
              setCreateFolderUnderId={setCreateFolderUnderId}
              selectedFolderId={selectedOption?.value}
            />
          ))}
        </div>
      )}
    </div>
  );
};
