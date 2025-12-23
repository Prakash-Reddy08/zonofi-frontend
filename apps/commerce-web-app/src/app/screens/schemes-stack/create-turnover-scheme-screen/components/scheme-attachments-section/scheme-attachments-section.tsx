import React, {
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from 'react';
import { Button } from '@mui/material';
import { GetString } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './scheme-attachments-section.scss';

export interface AttachmentFile {
  id: string;
  file: File;
  name: string;
  type: string;
}

export interface SchemeAttachmentsSectionRef {
  getAttachments: () => AttachmentFile[];
}

export interface SchemeAttachmentsSectionProps {
  onChange?: () => void;
}

export const SchemeAttachmentsSection = forwardRef<
  SchemeAttachmentsSectionRef,
  SchemeAttachmentsSectionProps
>((props, ref) => {
  const { onChange } = props;
  const [attachments, setAttachments] = useState<AttachmentFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newAttachments: AttachmentFile[] = Array.from(files).map(
        (file, index) => ({
          id: `${Date.now()}-${index}`,
          file,
          name: file.name,
          type: file.type,
        })
      );
      setAttachments((prev) => [...prev, ...newAttachments]);
    }
    // Reset input to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDeleteAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((attachment) => attachment.id !== id));
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) {
      return SHARED_SVGS.PdfIcon;
    }
    // Add more file type icons as needed
    return SHARED_SVGS.UploadFileIcon;
  };

  // Expose data via ref
  useImperativeHandle(ref, () => ({
    getAttachments: () => attachments,
  }));

  // Notify parent when attachments state changes
  useEffect(() => {
    if (onChange) {
      onChange();
    }
  }, [attachments, onChange]);

  return (
    <div className="scheme-attachments-section">
      <div className="scheme-attachments-section-header">
        <GetString
          text="Attachments"
          fontSize="16px"
          fontStyle="semibold"
          style={{ lineHeight: '22px' }}
        />
        <GetString
          text="Upload your attachments related to this scheme"
          fontSize="14px"
          fontColor="#8C8C8C"
          style={{ lineHeight: '20px' }}
        />
      </div>

      {attachments.length === 0 ? (
        <div className="scheme-attachments-empty-state">
          <Button
            variant="outlined"
            startIcon={
              <img
                src={SHARED_SVGS.UploadIconBlue}
                width={20}
                height={20}
                alt=""
              />
            }
            onClick={handleUploadClick}
            sx={{
              color: '#32A7E8',
              textTransform: 'none',
              backgroundColor: 'transparent',
              borderColor: '#32A7E8',
              fontSize: '14px',
              padding: '8px 16px',
              borderRadius: '4px',
              '&:hover': {
                backgroundColor: '#EBF6FD',
                borderColor: '#32A7E8',
              },
            }}
          >
            <span className="primary-font-semibold">Upload</span>
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv,.jpg,.jpeg,.png"
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div className="scheme-attachments-list">
          {attachments.map((attachment) => (
            <div key={attachment.id} className="scheme-attachment-item">
              <img
                src={getFileIcon(attachment.type)}
                alt="file icon"
                className="scheme-attachment-icon"
              />
              <div className="scheme-attachment-name">{attachment.name}</div>
              <div
                className="scheme-attachment-delete"
                onClick={() => handleDeleteAttachment(attachment.id)}
              >
                <SHARED_SVGS.DeleteIcon
                  color="#DD360C"
                  style={{
                    cursor: 'pointer',
                    width: '20px',
                    height: '20px',
                  }}
                />
              </div>
            </div>
          ))}
          <Button
            variant="outlined"
            startIcon={
              <img
                src={SHARED_SVGS.UploadIconBlue}
                width={20}
                height={20}
                alt=""
              />
            }
            onClick={handleUploadClick}
            sx={{
              color: '#32A7E8',
              textTransform: 'none',
              backgroundColor: 'transparent',
              borderColor: '#32A7E8',
              fontSize: '14px',
              padding: '8px 16px',
              borderRadius: '4px',
              height: '48px',
              '&:hover': {
                backgroundColor: '#EBF6FD',
                borderColor: '#32A7E8',
              },
            }}
          >
            <span className="primary-font-semibold">Upload</span>
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv,.jpg,.jpeg,.png"
            style={{ display: 'none' }}
          />
        </div>
      )}
    </div>
  );
});
