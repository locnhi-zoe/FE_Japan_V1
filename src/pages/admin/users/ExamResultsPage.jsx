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
    Search,
    Refresh,
    FilterList,
    Download,
    Visibility
} from '@mui/icons-material';

export default function ExamResultsPage() {
    const [page, setPage] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [filterResult, setFilterResult] = useState('');

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full p-6 sm:p-0">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Exam Results
                        </Typography>
                    </div>

                    <Button
                        variant="contained"
                        startIcon={<Download />}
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
                        Export Results
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
                    <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search student or test..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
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
                                value={filterResult}
                                onChange={(e) => setFilterResult(e.target.value)}
                                sx={{ borderRadius: '999px', '& fieldset': { borderColor: '#e5e7eb', borderRadius: '999px' } }}
                                IconComponent={FilterList}
                            >
                                <MenuItem value=""><em>All Results</em></MenuItem>
                                <MenuItem value="Passed">Passed</MenuItem>
                                <MenuItem value="Failed">Failed</MenuItem>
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
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Student Name</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Test Name</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Score</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Result</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Date</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">John Doe</span>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    JLPT N5 Mock Test 1
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    85 / 100
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label="Passed"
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
                                <TableCell sx={{ color: '#475569' }}>
                                    2023-11-01
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip title="View Details">
                                        <IconButton size="small" sx={{ color: '#3b82f6' }}>
                                            <Visibility fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>

                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">Jane Doe</span>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    JLPT N4 Mock Test 1
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    40 / 100
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label="Failed"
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
                                <TableCell sx={{ color: '#475569' }}>
                                    2023-11-02
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip title="View Details">
                                        <IconButton size="small" sx={{ color: '#3b82f6' }}>
                                            <Visibility fontSize="small" />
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
