import React, { useState, useMemo } from 'react';
import './creatable-folder-select.scss';
import { useOuterClick } from '@zonofi/communication-chats-stack';
import Icon from 'react-native-easy-icon';
import { SHARED_SVGS } from '@zonofi/shared';
import { CreateFolder } from '../../components/create-folder';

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
}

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
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedFolder, setExpandedFolder] = useState<IFolderOption | null>(
    null
  );
  const [searchInput, setSearchInput] = useState('');
  const [createFolderUnderId, setCreateFolderUnderId] = useState('');
  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.folder-dropdown')) return;
    setIsOpen(false);
    setExpandedFolder(null);
  });

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleFolder = (folder: IFolderOption) => {
    setExpandedFolder(expandedFolder === folder ? null : folder);
  };

  const handleOptionSelect = (option: IFolderOption) => {
    onOptionSelected(option);
    setIsOpen(false);
    setExpandedFolder(null);
    setCreateFolderUnderId('');
    setSearchInput(option.label);
  };

  const filteredOptions = useMemo(() => {
    if (!searchInput) return options;

    const searchLower = searchInput.toLowerCase();

    return options.reduce<IFolderOption[]>((acc, option) => {
      if (option.label.toLowerCase().includes(searchLower)) {
        acc.push(option);
      }

      if (option.children) {
        const matchingChildren = option.children.filter((child) =>
          child.label.toLowerCase().includes(searchLower)
        );

        if (matchingChildren.length > 0) {
          const filteredOption = {
            ...option,
            children: matchingChildren,
          };
          acc.push(filteredOption);
        }
      }

      return acc;
    }, []);
  }, [options, searchInput]);

  const showCreateOption = useMemo(
    () =>
      searchInput.trim() !== '' &&
      !options.some(
        (opt) =>
          opt.label.toLowerCase() === searchInput.toLowerCase() ||
          (opt.children &&
            opt.children.some(
              (child) => child.label.toLowerCase() === searchInput.toLowerCase()
            ))
      ),
    [options, searchInput]
  );

  const handleCreateOption = async (folderName: string) => {
    if (onCreateOption && folderName.trim()) {
      await onCreateOption(folderName.trim(), createFolderUnderId);
      setSearchInput('');
      setCreateFolderUnderId('');
    }
  };

  return (
    <div
      ref={dropdownRef}
      className={`folder-dropdown ${className || ''} ${isOpen ? 'open' : ''}`}
    >
      <div className="dropdown-label primary-font-regular">{label}</div>
      <div className="dropdown-toggle" onClick={toggleDropdown}>
        <input
          type="text"
          className="dropdown-input primary-font-regular"
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setIsOpen(true);
          }}
          placeholder={
            selectedOption?.label || placeholder || 'Select or search a folder'
          }
        />
        <div className="right-icon">
          {selectedOption?.label && selectedOption.value && (
            <span
              className="close-icon"
              onClick={() => {
                setSearchInput('');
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
          )}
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
          {filteredOptions.map((option) => (
            <div
              key={option.value}
              className="folder-option primary-font-regular"
            >
              <div
                className={`folder-toggle ${
                  expandedFolder === option ? 'expanded' : ''
                }`}
              >
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFolder(option);
                  }}
                  className={`caret ${expandedFolder === option ? 'open' : ''}`}
                >
                  <img
                    src={SHARED_SVGS.CaretDownIcon}
                    height={'20px'}
                    width={'20px'}
                  />
                </span>
                <span
                  className="folder-label"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOptionSelect(option);
                  }}
                >
                  {option.label}
                </span>
                <span
                  className="create-subfolder"
                  style={{ visibility: option.isParent ? 'visible' : 'hidden' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (expandedFolder !== option) {
                      toggleFolder(option);
                    }
                    setCreateFolderUnderId(option.value);
                  }}
                >
                  <div className="svg">
                    <img src={SHARED_SVGS.PlusIconBlack} alt="" />
                  </div>
                </span>
              </div>
              {expandedFolder === option && option.level < 4 && (
                <div className="child-folders">
                  {createFolderUnderId === option.value && (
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
                  {(option.children || []).map((child) => (
                    <div
                      key={child.value}
                      className="folder-option primary-font-regular"
                      onClick={() => handleOptionSelect(child)}
                    >
                      {child.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
