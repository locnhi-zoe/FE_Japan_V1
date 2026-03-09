import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Menu, MenuItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import { AccountCircle, Settings, Logout } from '@mui/icons-material';
import LogoutModal from './LogoutModal';

export default function AdminUserMenu() {
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const open = Boolean(anchorEl);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogoutClick = () => {
        handleMenuClose();
        setIsLogoutModalOpen(true);
    };

    const handleLogoutConfirm = () => {
        console.log("Logout triggered");
        sessionStorage.removeItem("adminToken");
        setIsLogoutModalOpen(false);
        navigate('/login');
    };

    return (
        <>
            <div
                className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition-colors border border-transparent hover:border-slate-100"
                onClick={handleMenuOpen}
            >
                <div className="flex flex-col items-end mr-1 hidden sm:flex">
                    <span className="text-sm font-bold text-slate-800 leading-none mb-1">Admin User</span>
                    <span className="text-xs text-slate-500 font-medium leading-none">Super Admin</span>
                </div>
                <Avatar
                    sx={{ width: 38, height: 38, bgcolor: '#2563EB' }}
                    className="font-semibold text-sm shadow-sm"
                >
                    A
                </Avatar>
            </div>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleMenuClose}
                onClick={handleMenuClose}
                PaperProps={{
                    elevation: 0,
                    sx: {
                        overflow: 'visible',
                        filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.08))',
                        mt: 1.5,
                        minWidth: 200,
                        borderRadius: '12px',
                        border: '1px solid #f1f5f9',
                        '& .MuiAvatar-root': {
                            width: 32,
                            height: 32,
                            ml: -0.5,
                            mr: 1,
                        },
                        '&:before': {
                            content: '""',
                            display: 'block',
                            position: 'absolute',
                            top: 0,
                            right: 20,
                            width: 10,
                            height: 10,
                            bgcolor: 'background.paper',
                            transform: 'translateY(-50%) rotate(45deg)',
                            zIndex: 0,
                            borderLeft: '1px solid #f1f5f9',
                            borderTop: '1px solid #f1f5f9'
                        },
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <MenuItem onClick={handleMenuClose} sx={{ py: 1.2 }}>
                    <ListItemIcon>
                        <AccountCircle fontSize="small" className="text-slate-500" />
                    </ListItemIcon>
                    <ListItemText primary="Profile" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
                </MenuItem>

                <MenuItem onClick={handleMenuClose} sx={{ py: 1.2 }}>
                    <ListItemIcon>
                        <Settings fontSize="small" className="text-slate-500" />
                    </ListItemIcon>
                    <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
                </MenuItem>

                <Divider sx={{ my: 0.5, borderColor: '#f1f5f9' }} />

                <MenuItem onClick={handleLogoutClick} sx={{ py: 1.2, color: '#ef4444' }}>
                    <ListItemIcon>
                        <Logout fontSize="small" sx={{ color: '#ef4444' }} />
                    </ListItemIcon>
                    <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }} />
                </MenuItem>
            </Menu>

            <LogoutModal
                open={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleLogoutConfirm}
            />
        </>
    );
}
