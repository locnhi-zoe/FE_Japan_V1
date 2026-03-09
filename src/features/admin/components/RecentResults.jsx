import React from 'react';
import { Paper, Typography, Avatar, Chip, Divider } from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const MOCK_RESULTS = [
    { id: 1, name: 'Nguyễn Văn A', desc: 'Practice - 80 điểm', status: 'PASS', bgColor: '#dcfce7', textColor: '#16a34a', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)', initial: 'N' },
    { id: 2, name: 'Nguyễn Văn A', desc: 'Exam - 70 điểm', status: 'PASS', bgColor: '#dcfce7', textColor: '#16a34a', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)', initial: 'N' },
    { id: 3, name: 'Trần Thị B', desc: 'Exam - 90 điểm', status: 'PASS', bgColor: '#dcfce7', textColor: '#16a34a', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)', initial: 'T' },
    { id: 4, name: 'Lê Văn C', desc: 'Practice - 45 điểm', status: 'FAIL', bgColor: '#fee2e2', textColor: '#dc2626', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)', initial: 'L' }
];

export default function RecentResults() {
    return (
        <Paper elevation={0} className="w-full bg-white flex flex-col rounded-[12px]" sx={{ border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            <div className="p-6 border-b border-slate-50 flex items-center gap-2">
                <TrendingUp className="text-blue-500" fontSize="small" />
                <Typography variant="subtitle1" sx={{ fontWeight: 600, letterSpacing: '0.01em' }} className="text-slate-700 tracking-wide">
                    Kết quả thi gần đây
                </Typography>
            </div>

            <div className="flex flex-col p-2">
                {MOCK_RESULTS.map((result, index) => (
                    <React.Fragment key={result.id}>
                        <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors">

                            <div className="flex items-center gap-4">
                                <Avatar sx={{ background: result.gradient, width: 44, height: 44 }} className="font-semibold text-white">
                                    {result.initial}
                                </Avatar>

                                <div className="flex flex-col">
                                    <Typography variant="body2" fontWeight="600" className="text-slate-800">
                                        {result.name}
                                    </Typography>
                                    <Typography variant="caption" className="text-slate-500">
                                        {result.desc}
                                    </Typography>
                                </div>
                            </div>

                            <Chip
                                label={result.status}
                                sx={{
                                    bgcolor: result.bgColor,
                                    color: result.textColor,
                                    fontWeight: 600,
                                    fontSize: '0.70rem',
                                    height: 24,
                                    borderRadius: '9999px',
                                    textTransform: 'uppercase'
                                }}
                            />

                        </div>
                        {index < MOCK_RESULTS.length - 1 && <Divider className="my-1 border-slate-100 mx-2" />}
                    </React.Fragment>
                ))}
            </div>
        </Paper>
    );
}
