import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

export default function LogoutModal({ open, onClose, onConfirm }) {
    return (
        <Dialog open={open} onClose={onClose} PaperProps={{ sx: { borderRadius: '12px', minWidth: '320px' } }}>
            <DialogTitle sx={{ pb: 1 }}>
                <Typography variant="h6" fontWeight="bold" className="text-slate-800">
                    Confirm Logout
                </Typography>
            </DialogTitle>
            <DialogContent dividers sx={{ pt: 3 }}>
                <Typography variant="body1" className="text-slate-600">
                    Are you sure you want to log out of the admin dashboard?
                </Typography>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    sx={{
                        textTransform: 'none',
                        fontWeight: 600,
                        color: '#475569',
                        borderColor: '#cbd5e1',
                        '&:hover': { borderColor: '#94a3b8', backgroundColor: '#f8fafc' }
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color="error"
                    sx={{ textTransform: 'none', fontWeight: 600, boxShadow: 'none' }}
                >
                    Logout
                </Button>
            </DialogActions>
        </Dialog>
    );
}
