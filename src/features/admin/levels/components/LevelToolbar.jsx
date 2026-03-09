import React from 'react';
import { TextField, InputAdornment, IconButton, Tooltip, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Search, Refresh, FilterList } from '@mui/icons-material';

export default function LevelToolbar({ onSearch, onFilter, onRefresh }) {
    return (
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full mb-6">
            <div className="flex gap-4 w-full sm:w-auto flex-1 max-w-md">
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Tìm cấp độ..."
                    onChange={(e) => onSearch(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search sx={{ color: '#64748b' }} />
                            </InputAdornment>
                        ),
                        sx: { borderRadius: '999px', backgroundColor: '#f8fafc', '& fieldset': { borderColor: '#e5e7eb', borderRadius: '999px' } }
                    }}
                />

                <FormControl size="small" sx={{ minWidth: 140, backgroundColor: '#f8fafc', borderRadius: '999px' }}>
                    <Select
                        displayEmpty
                        defaultValue=""
                        onChange={(e) => onFilter && onFilter(e.target.value)}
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
                    <IconButton onClick={onRefresh} sx={{ bgcolor: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '999px' }}>
                        <Refresh sx={{ color: '#64748b' }} />
                    </IconButton>
                </Tooltip>
            </div>
        </div>
    );
}
