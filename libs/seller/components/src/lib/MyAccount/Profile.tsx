import React, {
  useContext,
  useRef,
  useState,
  useEffect,
  useCallback,
} from 'react';
import './profile.scss';
import {
  CustomPopUp,
  ThemeContext,
  imageTitle,
  imagePicker,
  SHARED_SVGS,
} from '@zonofi/shared';
import { WarningModal } from './warningModal';
import {
  useUploadWorkspaceDocumentsMutation,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyDeleteDocumentQuery,
  User,
} from '@zonofi/seller-rtk-store';
import { UserDetails } from './UserProfile';
import { UploadToS3, RemoveFromS3 } from '@zonofi/common';

enum ActionType {
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

interface ProfileProps {
  userData: User;
  details: UserDetails;
  setDetails: React.Dispatch<React.SetStateAction<UserDetails>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
}

const DOCUMENT_CONFIG = {
  documentType: 'customer',
  subType: 'passport_photo',
  sequenceNo: '1',
} as const;

export const Profile: React.FC<ProfileProps> = ({
  userData,
  details,
  setDetails,
  setIsSaveActive,
}) => {
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteProfile] = useLazyDeleteDocumentQuery();
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const deleteRef = useRef<HTMLDivElement>(null);

  const [actionType, setActionType] = useState<ActionType>();
  const [profileModal, setProfileModal] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  const hasProfileImage =
    profileResponse?.data?.length > 0 && profileResponse.data[0]?.url;
  const profileImageUrl = hasProfileImage ? profileResponse.data[0].url : '';
  const userInitials = userData?.firstName
    ? imageTitle(userData.firstName, 2)
    : 'NA';

  const fetchProfile = useCallback(() => {
    getProfile({
      ...DOCUMENT_CONFIG,
      entityId: workspaceId,
      workspaceId,
    });
  }, [getProfile, workspaceId]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleImageUpload = async () => {
    try {
      const media = await imagePicker();
      if (!media?.[0]) return;

      setDetails({ ...details, contentType: media[0].mime });

      const response = await upload({
        ...DOCUMENT_CONFIG,
        entityId: workspaceId,
        mimeType: media[0].mime,
        workspaceId,
      }).unwrap();

      await UploadToS3(response.presignedUrl, {
        uri: media[0].path,
        type: media[0].mime,
      });

      setIsSaveActive(false);
      fetchProfile();
      setOpenWarningModal(false);
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  };

  const handleDeleteProfile = async () => {
    try {
      const response = await deleteProfile({
        ...DOCUMENT_CONFIG,
        entityId: workspaceId,
        workspaceId,
      });

      if (response?.data?.length > 0) {
        await Promise.all(
          response.data.map(async (item) => {
            try {
              await RemoveFromS3(item.url);
            } catch (error) {
              console.error('Error removing from S3:', error);
            }
          })
        );
      }

      fetchProfile();
      setOpenWarningModal(false);
    } catch (error) {
      console.error('Error deleting profile:', error);
      setOpenWarningModal(false);
    }
  };

  const handleUpdateAction = () => {
    setActionType(ActionType.UPDATE);
    setProfileModal(false);

    if (hasProfileImage) {
      setWarningMessage('Are you sure you want to re-upload?');
      setOpenWarningModal(true);
    } else {
      handleImageUpload();
    }
  };

  const handleDeleteAction = () => {
    setActionType(ActionType.DELETE);
    setProfileModal(false);
    setWarningMessage('Are you sure you want to remove your profile picture?');
    setOpenWarningModal(true);
  };

  const handleWarningConfirm = () => {
    if (actionType === ActionType.DELETE) {
      handleDeleteProfile();
    } else {
      handleImageUpload();
    }
  };

  const getButtonBackgroundColor = (type: ActionType) => {
    if (actionType !== type) return 'transparent';
    return theme.enableEdit ? theme.input.label : '#4481B41A';
  };

  const getButtonTextColor = (type: ActionType) => {
    if (actionType === type) {
      return theme.enableEdit ? '#fff' : '#4481B4';
    }
    return theme.enableEdit ? theme.input.label : '#1D1D22';
  };

  const renderProfileImage = () => {
    if (hasProfileImage) {
      return (
        <img
          className="profile-avatar-img"
          style={{
            backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
          }}
          src={profileImageUrl}
          alt="Profile"
        />
      );
    }

    return (
      <div
        className="profile-avatar-img"
        style={{
          backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
        }}
      >
        <span
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: '#000',
            fontSize: 40,
          }}
        >
          {userInitials}
        </span>
      </div>
    );
  };

  const renderEditBadge = () => (
    <div
      className="profile-edit-badge"
      style={{ borderColor: theme.enableEdit ? '#ededed' : '#fff' }}
    >
      <img src={SHARED_SVGS.EditBlackIcon} alt="Edit" />
    </div>
  );

  const renderPopupContent = () => (
    <div
      className="profile-popup-modal-container"
      style={{
        backgroundColor: theme?.menu?.background,
        borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
        height: hasProfileImage ? 78 : 45,
      }}
    >
      <button
        className="profile-popup-action-btn"
        style={{
          backgroundColor: getButtonBackgroundColor(ActionType.UPDATE),
        }}
        onClick={handleUpdateAction}
      >
        <span
          style={{
            color: getButtonTextColor(ActionType.UPDATE),
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {hasProfileImage ? 'Re Upload' : 'Upload Profile Photo'}
        </span>
      </button>

      {hasProfileImage && (
        <button
          className="profile-popup-action-btn"
          style={{
            backgroundColor: getButtonBackgroundColor(ActionType.DELETE),
          }}
          onClick={handleDeleteAction}
        >
          <span
            style={{
              color: getButtonTextColor(ActionType.DELETE),
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Remove
          </span>
        </button>
      )}
    </div>
  );

  return (
    <div>
      <CustomPopUp
        popupRef={deleteRef}
        icon={
          <div className="profile-image-wrapper">
            {renderProfileImage()}
            {renderEditBadge()}
          </div>
        }
        event="click"
        arrow={false}
        position={['bottom left']}
        open={profileModal}
        onOpen={() => setProfileModal(true)}
        onClose={() => setProfileModal(false)}
        content={renderPopupContent()}
      />

      <WarningModal
        open={openWarningModal}
        warningText={actionType === ActionType.UPDATE ? '' : undefined}
        warningMessage={
          <span>
            <strong>{warningMessage}</strong>
          </span>
        }
        buttonText={actionType === ActionType.DELETE ? 'Remove' : 'Re Upload'}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={handleWarningConfirm}
      />
    </div>
  );
};
