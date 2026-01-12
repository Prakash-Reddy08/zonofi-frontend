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
import {
  useAppSelector,
  getWorkspaceId,
  useUploadOrgsWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/common';
import './scheme-attachments-section.scss';

export interface AttachmentFile {
  id: string;
  file?: File;
  name: string;
  type: string;
  uploaded?: boolean;
  uploadUrl?: string;
}

export interface SchemeAttachmentsSectionRef {
  getAttachments: () => AttachmentFile[];
  uploadAttachments: (entityId: string) => Promise<string[]>; // Returns array of permanent URLs
}

export interface SchemeAttachmentsSectionProps {
  onChange?: () => void;
  uploadedFileName?: string;
}

export const SchemeAttachmentsSection = forwardRef<
  SchemeAttachmentsSectionRef,
  SchemeAttachmentsSectionProps
>((props, ref) => {
  const { onChange, uploadedFileName } = props;
  const [attachments, setAttachments] = useState<AttachmentFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [uploadDocument] = useUploadOrgsWorkspaceDocumentsMutation();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Convert File to base64 data URI
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newAttachments: AttachmentFile[] = await Promise.all(
        Array.from(files).map(async (file, index) => {
          const base64Uri = await fileToBase64(file);
          return {
            id: `${Date.now()}-${index}`,
            file,
            name: file.name,
            type: file.type,
            uploaded: false,
            uploadUrl: base64Uri,
          };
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

  // Upload attachments to S3 using presigned URLs
  const uploadAttachments = async (entityId: string): Promise<string[]> => {
    // Early return if no attachments to upload
    if (attachments.length === 0) {
      return [];
    }

    const permanentUrls: string[] = [];

    const uploadResults = await Promise.allSettled(
      attachments.map(async (attachment) => {
        if (attachment.uploaded || !attachment.uploadUrl) {
          // If already uploaded, use existing URL
          if (attachment.uploadUrl && !attachment.uploadUrl.includes('data:')) {
            permanentUrls.push(attachment.uploadUrl);
            return {
              attachment,
              success: true,
              permanentUrl: attachment.uploadUrl,
            };
          }
          return { attachment, success: false, error: 'No valid upload URL' };
        }

        try {
          // Get presigned URL - this API call associates the document with the entity
          const response = await uploadDocument({
            sellerWorkspaceId: workspaceId,
            body: {
              documentType: 'turnover_schemes',
              entityId: entityId,
              mimeType: attachment.type,
            },
          }).unwrap();

          if (response?.presignedUrl?.presignedUrl) {
            const presignedUrl = response.presignedUrl.presignedUrl;

            // Upload to S3
            await UploadToS3(presignedUrl, {
              uri: attachment.uploadUrl,
              type: attachment.type,
            });

            // Extract permanent S3 URL from presigned URL (remove query parameters)
            const urlObject = new URL(presignedUrl);
            const permanentUrl = urlObject.origin + urlObject.pathname;

            console.log(
              `✅ Uploaded attachment ${attachment.name} to S3: ${permanentUrl}`
            );
            permanentUrls.push(permanentUrl);

            // Mark as uploaded with permanent URL
            setAttachments((prev) =>
              prev.map((att) =>
                att.id === attachment.id
                  ? { ...att, uploaded: true, uploadUrl: permanentUrl }
                  : att
              )
            );

            return { attachment, success: true, permanentUrl };
          } else {
            throw new Error('No presigned URL received from API');
          }
        } catch (error) {
          console.error(
            `❌ Error uploading attachment ${attachment.name}:`,
            error
          );
          return { attachment, success: false, error };
        }
      })
    );

    // Check if any uploads failed
    const failures = uploadResults.filter(
      (result) =>
        result.status === 'rejected' ||
        (result.status === 'fulfilled' && !result.value.success)
    );

    if (failures.length > 0) {
      const errorMessage = `Failed to upload ${failures.length} attachment(s)`;
      console.error(errorMessage, failures);
      throw new Error(errorMessage);
    }

    console.log(
      `✅ Successfully uploaded ${uploadResults.length} attachment(s) for scheme ${entityId}`
    );
    return permanentUrls;
  };

  // Expose data via ref
  useImperativeHandle(ref, () => ({
    getAttachments: () => attachments,
    uploadAttachments,
  }));

  // Notify parent when attachments state changes - debounced to prevent excessive re-renders
  useEffect(() => {
    if (onChange) {
      const timeoutId = setTimeout(() => {
        onChange();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [attachments, onChange]);

  useEffect(() => {
    if (uploadedFileName) {
      setAttachments([
        {
          id: uploadedFileName,
          name: uploadedFileName,
          type: uploadedFileName?.includes('pdf')
            ? 'application/pdf'
            : `image/${uploadedFileName?.split('.').pop()}`,
        },
      ]);
    }
  }, [uploadedFileName]);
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
          {(!attachments || attachments.length === 0) && (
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
          )}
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
