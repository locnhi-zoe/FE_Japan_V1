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
    Pagination,
    Box,
    LinearProgress
} from '@mui/material';
import {
    Search,
    Refresh,
    FilterList,
    Download
} from '@mui/icons-material';

export default function LearningProgressPage() {
    const [page, setPage] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [filterLevel, setFilterLevel] = useState('');

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full p-6 sm:p-0">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: '0.01em', color: '#111827' }} className="tracking-wide">
                            Learning Progress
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
                        Export Report
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
                    <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search student..."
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
                                value={filterLevel}
                                onChange={(e) => setFilterLevel(e.target.value)}
                                sx={{ borderRadius: '999px', '& fieldset': { borderColor: '#e5e7eb', borderRadius: '999px' } }}
                                IconComponent={FilterList}
                            >
                                <MenuItem value=""><em>All Levels</em></MenuItem>
                                <MenuItem value="N5">N5</MenuItem>
                                <MenuItem value="N4">N4</MenuItem>
                                <MenuItem value="N3">N3</MenuItem>
                                <MenuItem value="N2">N2</MenuItem>
                                <MenuItem value="N1">N1</MenuItem>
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
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Level</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Completed Topics</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Completed Vocabulary</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Progress Percentage</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Last Activity</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">John Doe</span>
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    N5
                                </TableCell>
                                <TableCell align="center" sx={{ color: '#475569' }}>
                                    12 / 20
                                </TableCell>
                                <TableCell align="center" sx={{ color: '#475569' }}>
                                    150 / 800
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    <Box className="flex items-center">
                                        <Box className="w-full mr-2">
                                            <LinearProgress variant="determinate" value={60} />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            60%
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    2 hours ago
                                </TableCell>
                            </TableRow>

                            <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}>
                                <TableCell component="th" scope="row">
                                    <span className="font-semibold text-slate-800">Jane Doe</span>
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500, color: '#0f172a' }}>
                                    N4
                                </TableCell>
                                <TableCell align="center" sx={{ color: '#475569' }}>
                                    20 / 20
                                </TableCell>
                                <TableCell align="center" sx={{ color: '#475569' }}>
                                    800 / 800
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    <Box className="flex items-center">
                                        <Box className="w-full mr-2">
                                            <LinearProgress variant="determinate" value={100} color="success" />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            100%
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell sx={{ color: '#475569' }}>
                                    1 day ago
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
