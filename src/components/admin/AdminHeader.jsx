import React from 'react';
import { IconButton, Badge, Typography } from '@mui/material';
import { NotificationsNone } from '@mui/icons-material';
import AdminUserMenu from './AdminUserMenu';

export default function AdminHeader() {
    return (
        <header className="h-16 px-8 flex items-center justify-between bg-white sticky top-0 z-10 shrink-0 border-b border-[#e5e7eb]">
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
