import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SHARED_PNGS } from '@zonofi/shared';

interface IdentificationConfirmationModalProps {
  open: boolean;
  phone: string;
  onClose: () => void;
  onAddBusiness: () => void;
  onAddPersonal: () => void;
}

export const IdentificationConfirmationModal: React.FC<
  IdentificationConfirmationModalProps
> = ({ open, phone, onClose, onAddBusiness, onAddPersonal }) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth="md"
    PaperProps={{ style: { borderRadius: 16, minWidth: 500 } }}
  >
    <DialogTitle
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pb: 0,
      }}
    >
      <Typography variant="h6" fontWeight={600}>
        Identify customer !
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <PhoneIcon sx={{ color: '#3da6e8' }} />
        <Typography variant="subtitle1" fontWeight={500} sx={{ color: '#222' }}>
          {phone}
        </Typography>
        <IconButton onClick={onClose} size="small" sx={{ ml: 1 }}>
          <CloseIcon sx={{ color: '#e74c3c' }} />
        </IconButton>
      </Box>
    </DialogTitle>
    <DialogContent sx={{ pt: 2, pb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          justifyContent: 'center',
          alignItems: 'stretch',
          mt: 2,
        }}
      >
        {/* Business Customer */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            border: '1px solid #e0e0e0',
            borderRadius: 10,
            p: 3,
            minWidth: 220,
          }}
        >
          <img src={SHARED_PNGS.BusinessContact} alt="business" />
          <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 1 }}>
            Business Customer
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#666', textAlign: 'center', mt: 1, mb: 2 }}
          >
            Save as a business contact in your database.
          </Typography>
          <Button
            variant="outlined"
            startIcon={<PersonIcon />}
            sx={{
              color: '#2196f3',
              borderColor: '#2196f3',
              borderRadius: 6,
              fontWeight: 500,
              textTransform: 'none',
              px: 3,
              py: 1.2,
            }}
            onClick={onAddBusiness}
          >
            Add Customer
          </Button>
        </Box>
        {/* Personal Customer */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            border: '1px solid #e0e0e0',
            borderRadius: 10,
            p: 3,
            minWidth: 220,
          }}
        >
          <img src={SHARED_PNGS.PersonalContact} alt="personal" />
          <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 1 }}>
            Personal Customer
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: '#666', textAlign: 'center', mt: 1, mb: 2 }}
          >
            This customer will be added to your archived customers.
          </Typography>
          <Button
            variant="outlined"
            startIcon={<PersonIcon />}
            sx={{
              color: '#2196f3',
              borderColor: '#2196f3',
              borderRadius: 6,
              fontWeight: 500,
              textTransform: 'none',
              px: 3,
              py: 1.2,
            }}
            onClick={onAddPersonal}
          >
            Add to Archive
          </Button>
        </Box>
      </Box>
    </DialogContent>
  </Dialog>
);
