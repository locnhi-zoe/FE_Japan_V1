import React from 'react';
import StatsCard from '../components/StatsCard';
import RecentResults from '../components/RecentResults';
import LevelStatistics from '../components/LevelStatistics';
import { School, Folder, Translate, Group } from '@mui/icons-material';

const MOCK_STATS = [
    { title: 'Cấp độ', value: '5', subtitle: 'N5 - N1', icon: School, iconBg: '#dbeafe', iconColor: '#2563eb' },
    { title: 'Chủ đề', value: '6', subtitle: 'Đang hoạt động', icon: Folder, iconBg: '#dcfce7', iconColor: '#16a34a' },
    { title: 'Từ vựng', value: '6', subtitle: 'Tổng số từ', icon: Translate, iconBg: '#fef3c7', iconColor: '#ca8a04' },
    { title: 'Học viên', value: '3', subtitle: 'Đang hoạt động', icon: Group, iconBg: '#f3e8ff', iconColor: '#9333ea' },
];

export default function AdminDashboardPage() {
    return (
        <div className="flex flex-col gap-[24px] mb-[24px] max-w-7xl mx-auto w-full">

            {/* Top Row: Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {MOCK_STATS.map((stat, idx) => (
                    <StatsCard
                        key={idx}
                        title={stat.title}
                        value={stat.value}
                        subtitle={stat.subtitle}
                        icon={stat.icon}
                        iconBg={stat.iconBg}
                        iconColor={stat.iconColor}
                    />
                ))}
            </div>

            {/* Bottom Row: Detailed Context Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] pb-12">
                <RecentResults />
                <LevelStatistics />
            </div>

        </div>
    );
}
