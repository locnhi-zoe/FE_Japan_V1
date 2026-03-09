import React, { useState, useEffect } from 'react';
import { Typography, Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import LevelToolbar from '../components/LevelToolbar';
import LevelTable from '../components/LevelTable';
import LevelModal from '../components/LevelModal';
import { getAllLevels } from '../../../../services/levelService';

// Initial Mock Data
const initialMockLevels = [
    { id: 1, name: 'N5', description: 'Trình độ cơ bản', topics: 4, vocab: 6, status: 'Active' },
    { id: 2, name: 'N4', description: 'Trình độ sơ cấp', topics: 2, vocab: 0, status: 'Active' },
    { id: 3, name: 'N3', description: 'Trình độ trung cấp', topics: 0, vocab: 0, status: 'Active' },
    { id: 4, name: 'N2', description: 'Trình độ cao cấp', topics: 0, vocab: 0, status: 'Inactive' },
    { id: 5, name: 'N1', description: 'Trình độ nâng cao', topics: 0, vocab: 0, status: 'Inactive' }
];

export default function LevelsPage() {
    const [levels, setLevels] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLevel, setEditingLevel] = useState(null);

    const fetchLevels = async () => {
        try {
            const res = await getAllLevels();
            // Store the levels in state and map to UI expectations
            const formattedLevels = res.data.content.map(lvl => ({
                ...lvl,
                name: lvl.levelName,
                description: lvl.adminName ? `Tạo bởi: ${lvl.adminName}` : 'Level details',
                topics: lvl.topicCount || lvl.topics || 0,
                vocab: lvl.vocabularyCount || lvl.vocabCount || lvl.vocab || 0,
                status: lvl.status || 'Active'
            }));
            setLevels(formattedLevels);
        } catch (error) {
            console.error("Failed to fetch levels", error);
        }
    };

    useEffect(() => {
        fetchLevels();
    }, []);

    // Handlers
    const handleSearch = (query) => {
        setSearchQuery(query.toLowerCase());
    };

    const handleFilter = (status) => {
        setFilterStatus(status);
    };

    const handleRefresh = () => {
        fetchLevels();
        setSearchQuery('');
        setFilterStatus('');
    };

    const handleOpenAddModal = () => {
        setEditingLevel(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (level) => {
        setEditingLevel(level);
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa cấp độ này?')) {
            setLevels(prev => prev.filter(lvl => lvl.id !== id));
        }
    };

    const handleSaveModal = (data) => {
        if (editingLevel) {
            setLevels(prev => prev.map(lvl =>
                lvl.id === editingLevel.id ? { ...lvl, ...data } : lvl
            ));
        } else {
            const newLevel = { ...data, id: Date.now(), topics: 0, vocab: 0 };
            setLevels(prev => [newLevel, ...prev]);
        }
    };

    // Filtered data
    const filteredLevels = levels.filter(lvl => {
        const itemName = lvl.name || '';
        const itemDesc = lvl.description || '';
        const matchesSearch = itemName.toLowerCase().includes(searchQuery) || itemDesc.toLowerCase().includes(searchQuery);
        const matchesStatus = filterStatus === '' ? true : lvl.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">

            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Levels
                        </Typography>
                    </div>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleOpenAddModal}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: '9999px',
                            boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)',
                            px: 3,
                            py: 1,
                            background: 'linear-gradient(135deg,#3b82f6,#6366f1)',
                            color: 'white'
                        }}
                    >
                        + Thêm cấp độ
                    </Button>
                </div>

                {/* Search and filter toolbar relocated per standard Page Header structure */}
                <LevelToolbar onSearch={handleSearch} onFilter={handleFilter} onRefresh={handleRefresh} />
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col">
                <LevelTable
                    data={filteredLevels}
                    onEdit={handleOpenEditModal}
                    onDelete={handleDelete}
                />
            </div>

            {/* Reusable Form Modal */}
            <LevelModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveModal}
                initialData={editingLevel}
            />

        </div>
    );
}
