import React from 'react';
import { Paper, Typography, Avatar, Divider } from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';

const MOCK_STATS = [
    { id: 'N5', title: 'N5', desc: 'Trình độ cơ bản - Có thể hiểu tiếng Nhật cơ bản', topics: 4, vocab: 6 },
    { id: 'N4', title: 'N4', desc: 'Trình độ sơ cấp - Có thể hiểu tiếng Nhật cơ bản trong cuộc sống hàng ngày', topics: 2, vocab: 0 },
    { id: 'N3', title: 'N3', desc: 'Trình độ trung cấp - Có thể hiểu tiếng Nhật trong các tình huống hàng ngày', topics: 0, vocab: 0 },
    { id: 'N2', title: 'N2', desc: 'Trình độ trên trung cấp - Có thể hiểu tiếng Nhật trong nhiều tình huống', topics: 0, vocab: 0 },
    { id: 'N1', title: 'N1', desc: 'Trình độ cao cấp - Có thể hiểu tiếng Nhật trong mọi tình huống', topics: 0, vocab: 0 }
];

export default function LevelStatistics() {
    return (
        <Paper elevation={0} className="w-full bg-white flex flex-col rounded-[12px]" sx={{ border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            <div className="p-6 border-b border-slate-50 flex items-center gap-2">
                <CheckCircleOutline className="text-green-500" fontSize="small" />
                <Typography variant="subtitle1" sx={{ fontWeight: 600, letterSpacing: '0.01em' }} className="text-slate-700 tracking-wide">
                    Thống kê theo Level
                </Typography>
            </div>

            <div className="flex flex-col p-2">
                {MOCK_STATS.map((stat, index) => (
                    <React.Fragment key={stat.id}>
                        <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors">

                            <div className="flex items-center gap-4">
                                <Avatar sx={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', width: 44, height: 44 }} className="font-bold text-white tracking-wider text-sm shadow-sm">
                                    {stat.title}
                                </Avatar>

                                <div className="flex flex-col justify-center">
                                    <Typography variant="body2" fontWeight="700" className="text-slate-800 leading-tight">
                                        {stat.title}
                                    </Typography>
                                    <Typography variant="caption" className="text-slate-500 pr-10 max-w-sm">
                                        {stat.desc}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex flex-col items-end shrink-0">
                                <Typography variant="caption" fontWeight="500" className="text-slate-600 leading-tight">
                                    {stat.topics} chủ đề
                                </Typography>
                                <Typography variant="caption" className="text-slate-400">
                                    {stat.vocab} từ vựng
                                </Typography>
                            </div>

                        </div>
                        {index < MOCK_STATS.length - 1 && <Divider className="my-1 border-slate-100 mx-2" />}
                    </React.Fragment>
                ))}
            </div>
        </Paper>
    );
}
