import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Chip,
    Tooltip,
    Avatar
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

export default function LevelTable({ data, onEdit, onDelete }) {
    return (
        <TableContainer component={Paper} elevation={0} className="bg-white rounded-[12px] overflow-hidden" sx={{ border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
            <Table sx={{ minWidth: 650 }}>
                <TableHead sx={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Level</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Description</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Topics</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Vocabulary</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569' }} align="center">Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 6, color: '#64748b' }}>
                                Không tìm thấy dữ liệu.
                            </TableCell>
                        </TableRow>
                    ) : (
                        data.map((row) => (
                            <TableRow
                                key={row.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: '#f3f4f6' } }}
                            >
                                <TableCell component="th" scope="row">
                                    <div className="flex items-center">
                                        <span className="font-semibold text-slate-800">{row.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell sx={{ color: '#475569', maxWidth: '300px' }} className="truncate">
                                    {row.description}
                                </TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500 }}>{row.topics}</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 500 }}>{row.vocab}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.status}
                                        sx={{
                                            bgcolor: row.status === 'Active' ? '#dcfce7' : '#fee2e2',
                                            color: row.status === 'Active' ? '#16a34a' : '#dc2626',
                                            fontWeight: 600,
                                            height: 24,
                                            fontSize: '0.75rem',
                                            borderRadius: '9999px'
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip title="Edit">
                                        <IconButton size="small" onClick={() => onEdit(row)} sx={{ color: '#3b82f6' }}>
                                            <Edit fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton size="small" onClick={() => onDelete(row.id)} sx={{ color: '#ef4444' }}>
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
    );
}
