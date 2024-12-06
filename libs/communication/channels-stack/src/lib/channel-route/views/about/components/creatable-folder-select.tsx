import React, { useState, useMemo } from 'react';
import './creatable-folder-select.scss';
import { useOuterClick } from '@zonofi/communication-chats-stack';
import Icon from 'react-native-easy-icon';

export interface IFolderOption {
  label: string;
  value: string;
  children?: Omit<IFolderOption, 'children'>[];
}

interface CreatableFolderSelectProps {
  options: IFolderOption[];
  selectedOption?: IFolderOption;
  onOptionSelected: (option: IFolderOption) => void;
  onCreateOption: (newOptionLabel: string) => void;
  placeholder?: string;
  className?: string;
  label: string;
}

export const CreatableFolderSelect: React.FC<CreatableFolderSelectProps> = ({
  options,
  selectedOption,
  onOptionSelected,
  onCreateOption,
  placeholder,
  className,
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedFolder, setExpandedFolder] = useState<IFolderOption | null>(
    null
  );
  const [searchInput, setSearchInput] = useState('');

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

  const handleCreateOption = () => {
    if (onCreateOption && searchInput.trim()) {
      onCreateOption(searchInput.trim());
      setIsOpen(false);
      setSearchInput('');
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
        <span className={`caret ${isOpen ? 'open' : ''}`}>
          <Icon type="feather" name="chevron-down" color="#000" size={20} />
        </span>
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
                onClick={() => toggleFolder(option)}
              >
                {option.children && (
                  <span
                    className={`caret ${
                      expandedFolder === option ? 'open' : ''
                    }`}
                  >
                    <Icon
                      type="antdesign"
                      name="caretright"
                      size={12}
                      color="#000"
                    />
                  </span>
                )}
                <span className="folder-label">{option.label}</span>
              </div>
              {expandedFolder === option && option.children && (
                <div className="child-folders">
                  {option.children.map((child) => (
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

          {showCreateOption && (
            <div
              className="create-option primary-font-regular"
              onClick={handleCreateOption}
            >
              <span className="icon">
                <Icon
                  type="feather"
                  name="plus-circle"
                  size={20}
                  color="#32A7E8"
                />
              </span>
              Add "{searchInput}" as new folder
            </div>
          )}
        </div>
      )}
    </div>
  );
};
