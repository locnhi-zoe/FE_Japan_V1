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
    Pagination,
    Box
} from '@mui/material';
import {
    Add,
    Search,
    Refresh,
    FilterList,
    Edit,
    Delete
} from '@mui/icons-material';

export default function StudentsPage() {
    const [page, setPage] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [filterStatus, setFilterStatus] = useState('');

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full p-6 sm:p-0">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Students
                        </Typography>
                    </div>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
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
                        Add Student
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
                    <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search students..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                                sx: { borderRadius: '999px', backgroundColor: '#f0f4f8', '& fieldset': { border: 'none' } }
                            }}
                        />

                        <FormControl size="small" sx={{ minWidth: 170, backgroundColor: '#f0f4f8', borderRadius: '999px' }}>
                            <Select
                                displayEmpty
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                sx={{ borderRadius: '999px', '& fieldset': { border: 'none' } }}
                                IconComponent={FilterList}
                            >
                                <MenuItem value=""><em>All Status</em></MenuItem>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </div>

                    <div className="flex shrink-0">
                        <Tooltip title="Refresh">
                            <IconButton sx={{ bgcolor: '#f0f4f8', borderRadius: '999px', '&:hover': { bgcolor: '#e2e8f0' } }}>
                                <Refresh sx={{ color: '#64748b' }} />
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
            </div>

            {/* Main Content Area / Data Table */}
            <div className="flex flex-col">
                <TableContainer component={Paper} elevation={0} className="bg-white rounded-[24px] overflow-hidden mb-6" sx={{ boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)' }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Student Name</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Email</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Level</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">John Doe</span>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    john@example.com
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    N5
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label="Active"
                                        sx={{
                                            bgcolor: '#dcfce7',
                                            color: '#16a34a',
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

                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">Jane Doe</span>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    jane@example.com
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    N4
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label="Inactive"
                                        sx={{
                                            bgcolor: '#fee2e2',
                                            color: '#dc2626',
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
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box display="flex" justifyContent="center" mt={2} mb={4}>
                    <Pagination
                        count={10}
                        page={page + 1}
                        onChange={(e, v) => setPage(v - 1)}
                        color="primary"
                        shape="rounded"
                    />
                </Box>
            </div>
        </div>
    );
}
