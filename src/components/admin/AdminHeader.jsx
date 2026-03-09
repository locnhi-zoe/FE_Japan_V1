import React from 'react';
import { IconButton, Badge, Typography } from '@mui/material';
import { NotificationsNone } from '@mui/icons-material';
import AdminUserMenu from './AdminUserMenu';

export default function AdminHeader() {
    return (
        <header className="h-16 px-8 flex items-center justify-between bg-white/90 backdrop-blur-md sticky top-0 z-10 shrink-0 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-b border-transparent">
            <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: '0.01em' }} className="text-slate-800 tracking-wide">
                Dashboard
            </Typography>

            <div className="flex items-center gap-4">
                <IconButton size="small" className="text-slate-500 hover:bg-slate-100 transition-colors">
                    <Badge badgeContent={3} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.65rem', minWidth: '18px', height: '18px' } }}>
                        <NotificationsNone />
                    </Badge>
                </IconButton>

                <AdminUserMenu />
            </div>
        </header>
    );
}
