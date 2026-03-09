import React, { useState, useEffect } from 'react';
import {
    Typography,
    Button,
    TextField,
    InputAdornment,
    IconButton,
    Tooltip,
    FormControl,
    Select,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Avatar,
    Pagination,
    Box,
    CircularProgress
} from '@mui/material';
import {
    Add,
    Search,
    Refresh,
    FilterList,
    Edit,
    Delete
} from '@mui/icons-material';
import { getTopics } from '../../../services/topicService';


export default function TopicsPage() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [filterStatus, setFilterStatus] = useState('');

    const fetchTopics = async () => {
        try {
            setLoading(true);
            const res = await getTopics({
                page,
                size,
                keyword,
                sort: "createdAt,desc"
            });
            if (res.data.success) {
                const data = res.data.data;
                setTopics(data.content);
                setTotalPages(data.totalPages);
            }
        } catch (error) {
            console.error("Failed to fetch topics", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchTopics();
        }, 500);
        return () => clearTimeout(timer);
    }, [page, size, keyword]);

    const handleSearch = (e) => {
        setKeyword(e.target.value);
        setPage(0);
    };

    const handleFilter = (e) => {
        setFilterStatus(e.target.value);
    };

    const handlePageChange = (event, value) => {
        setPage(value - 1);
    };

    const filteredTopics = topics.filter(topic => {
        const status = topic.status || 'Active'; // Default active since no status present in basic response
        const matchesStatus = filterStatus === '' ? true : status === filterStatus;
        return matchesStatus;
    });

    const getAbbreviation = (name) => {
        if (!name) return '';
        const words = name.split(' ');
        if (words.length > 1) {
            return (words[0][0] + words[1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full p-6 sm:p-0">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Topics
                        </Typography>
                    </div>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: '8px',
                            boxShadow: 'none',
                            px: 3,
                            py: 1,
                            background: 'linear-gradient(135deg,#3b82f6,#6366f1)',
                            color: 'white'
                        }}
                    >
                        Thêm chủ đề
                    </Button>
                </div>

                {/* Toolbar moved into Page Header per standard structure */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
                    <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Tìm chủ đề..."
                            onChange={handleSearch}
                            InputProps={{

                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                                sx: { borderRadius: '999px', backgroundColor: '#f8fafc', '& fieldset': { borderColor: '#e5e7eb', borderRadius: '999px' } }
                            }}
                        />

                        <FormControl size="small" sx={{ minWidth: 170, backgroundColor: '#f8fafc', borderRadius: '999px' }}>
                            <Select
                                displayEmpty
                                value={filterStatus}
                                onChange={handleFilter}
                                sx={{ borderRadius: '999px', '& fieldset': { borderColor: '#e5e7eb', borderRadius: '999px' } }}
                                IconComponent={FilterList}
                            >
                                <MenuItem value=""><em>Tất cả trạng thái</em></MenuItem>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </div>

                    <div className="flex shrink-0">
                        <Tooltip title="Refresh">
                            <IconButton onClick={fetchTopics} sx={{ bgcolor: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '999px' }}>
                                <Refresh sx={{ color: '#64748b' }} />
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
            </div>

            {/* Main Content Area / Data Table */}
            <div className="flex flex-col">
                {/* Table */}
                <TableContainer component={Paper} elevation={0} className="bg-white rounded-[12px] overflow-hidden mb-6" sx={{ border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Topic</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Description</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Level</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Vocabulary</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                                        <CircularProgress />
                                    </TableCell>
                                </TableRow>
                            ) : filteredTopics.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 6, color: '#64748b' }}>
                                        Không tìm thấy chủ đề nào.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredTopics.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <div className="flex items-center">
                                                <span className="font-semibold text-slate-800">{row.topicName}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell sx={{ color: '#475569', maxWidth: '300px' }} className="truncate">
                                            {typeof row.description === 'string' && row.description !== '' ? row.description : "-"}
                                        </TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>{row.levelName}</TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                            {new Date(row.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={row.status || 'Active'}
                                                sx={{
                                                    bgcolor: (row.status || 'Active') === 'Active' ? '#dcfce7' : '#fee2e2',
                                                    color: (row.status || 'Active') === 'Active' ? '#16a34a' : '#dc2626',
                                                    fontWeight: 600,
                                                    height: 24,
                                                    fontSize: '0.75rem',
                                                    borderRadius: '9999px',
                                                    textTransform: 'uppercase'
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Tooltip title="Edit">
                                                <IconButton size="small" sx={{ color: '#3b82f6' }}>
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete">
                                                <IconButton size="small" sx={{ color: '#ef4444' }}>
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination Placeholder */}
                <Box display="flex" justifyContent="center" mt={2} mb={4}>
                    <Pagination
                        count={totalPages}
                        page={page + 1}
                        onChange={handlePageChange}
                        color="primary"
                        shape="rounded"
                    />
                </Box>
            </div>
        </div>
    );
}
