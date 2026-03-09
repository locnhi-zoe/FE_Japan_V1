import React, { useState } from 'react';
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

export default function TestsPage() {
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [filterStatus, setFilterStatus] = useState('');

    const handleSearch = (e) => {
        // Search logic here
    };

    const handleFilter = (e) => {
        setFilterStatus(e.target.value);
    };

    const handlePageChange = (event, value) => {
        setPage(value - 1);
    };

    const getAbbreviation = (name) => {
        if (!name) return '';
        const words = name.split(' ');
        if (words.length > 1) {
            return (words[0][0] + words[1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    // Placeholder data
    const filteredItems = [
        { id: 1, testName: "JLPT N5 Mock Test 1", level: "N5", questions: 50, duration: "45 mins", status: "Active" },
        { id: 2, testName: "JLPT N4 Mock Test 1", level: "N4", questions: 45, duration: "60 mins", status: "Active" }
    ];

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full p-6 sm:p-0">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Tests
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#64748b', mt: 1 }}>
                            Manage test sets and examinations.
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
                        Add Test
                    </Button>
                </div>

                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
                    <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search tests..."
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
                                <MenuItem value=""><em>All status</em></MenuItem>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </div>

                    <div className="flex shrink-0">
                        <Tooltip title="Refresh">
                            <IconButton sx={{ bgcolor: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '999px' }}>
                                <Refresh sx={{ color: '#64748b' }} />
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
            </div>

            {/* Main Content Area / Data Table */}
            <div className="flex flex-col">
                <TableContainer component={Paper} elevation={0} className="bg-white rounded-[12px] overflow-hidden mb-6" sx={{ border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Test Name</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Level</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Number of Questions</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Duration</TableCell>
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
                            ) : filteredItems.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 6, color: '#64748b' }}>
                                        No tests found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredItems.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <div className="flex items-center">
                                                <span className="font-semibold text-slate-800">{row.testName}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>{row.level}</TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                            {row.questions}
                                        </TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                            {row.duration}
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
