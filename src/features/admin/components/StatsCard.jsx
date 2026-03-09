import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

export default function StatsCard({ title, value, subtitle, icon: Icon, iconBg, iconColor }) {
    return (
        <Paper
            elevation={0}
            className="p-6 flex items-start justify-between bg-white rounded-[12px]"
            sx={{ border: '1px solid #f1f5f9', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
        >
            <div className="flex flex-col gap-1">
                <Typography variant="body2" fontWeight="500" className="text-slate-500">
                    {title}
                </Typography>
                <Typography variant="h5" fontWeight="700" className="text-slate-800">
                    {value}
                </Typography>
                <Typography variant="caption" className="text-slate-400 mt-1">
                    {subtitle}
                </Typography>
            </div>

            <Box
                sx={{ backgroundColor: iconBg, color: iconColor }}
                className="p-3 rounded-lg flex items-center justify-center shrink-0"
            >
                <Icon fontSize="medium" color="inherit" />
            </Box>
        </Paper>
    );
}
