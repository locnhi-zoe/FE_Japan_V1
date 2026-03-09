import React from 'react';
import { IconButton, Avatar, Badge, Typography } from '@mui/material';
import { NotificationsNone, Settings } from '@mui/icons-material';

export default function DashboardHeader() {
    return (
        <header className="h-16 px-8 flex items-center justify-between bg-white border-b border-slate-200 sticky top-0 z-10 shrink-0 shadow-sm shadow-slate-100/50">
            <Typography variant="h6" fontWeight="700" className="text-slate-800">
                Dashboard
            </Typography>

            <div className="flex items-center gap-4">
                <IconButton size="small" className="text-slate-500 hover:bg-slate-100">
                    <Badge badgeContent={3} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.65rem', minWidth: '18px', height: '18px' } }}>
                        <NotificationsNone />
                    </Badge>
                </IconButton>

                <IconButton size="small" className="text-slate-500 hover:bg-slate-100">
                    <Settings />
                </IconButton>

                <Avatar
                    sx={{ width: 36, height: 36, bgcolor: '#1976d2', ml: 1, cursor: 'pointer' }}
                    className="hover:ring-2 hover:ring-blue-100 transition-all font-semibold text-sm"
                >
                    A
                </Avatar>
            </div>
        </header>
    );
}
