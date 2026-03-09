import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
    Typography,
    Box
} from '@mui/material';
import {
    Dashboard,
    ExpandLess,
    ExpandMore,
    LibraryBooks,
    PeopleAlt,
    School,
    Category,
    Translate,
    Quiz,
    HelpOutline,
    PersonOutline,
    Timeline,
    AssignmentTurnedIn
} from '@mui/icons-material';

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [openContent, setOpenContent] = useState(true);
    const [openUsers, setOpenUsers] = useState(true);

    const isActive = (path) => {
        if (path === '/admin/dashboard') return location.pathname === '/admin' || location.pathname === '/admin/dashboard';
        return location.pathname.startsWith(path);
    };

    const getItemStyle = (path) => ({
        borderRadius: '8px',
        py: 0.5,
        mb: path === '/admin/dashboard' ? 2 : 0.5,
        backgroundColor: isActive(path) ? '#2563eb' : 'transparent',
        transition: 'background-color 0.2s',
        '&:hover': {
            backgroundColor: isActive(path) ? '#2563eb' : '#1f2937'
        }
    });

    const getIconStyle = (path) => ({
        minWidth: 40,
        color: isActive(path) ? '#ffffff' : 'inherit'
    });

    const getTextStyle = (path) => (
        isActive(path) ? "text-white font-semibold" : ""
    );

    return (
        <div className="w-[280px] h-screen bg-[#111827] text-slate-300 flex flex-col flex-shrink-0 sticky top-0 overflow-y-auto">
            {/* Brand / Logo Area */}
            <div className="h-20 flex items-center px-6 border-b border-white/10 shrink-0">
                <School className="text-blue-500 mr-3" fontSize="large" />
                <Box>
                    <Typography variant="subtitle1" fontWeight="bold" className="text-white leading-tight">
                        NIHONGO
                    </Typography>
                    <Typography variant="caption" className="text-slate-500">
                        Hệ thống quản trị
                    </Typography>
                </Box>
            </div>

            {/* Navigation Menu */}
            <List component="nav" className="flex-1 px-4 py-4 space-y-1">

                {/* Dashboard Active Item */}
                <ListItemButton
                    onClick={() => navigate('/admin/dashboard')}
                    sx={{ ...getItemStyle('/admin/dashboard'), py: 1 }}
                >
                    <ListItemIcon sx={getIconStyle('/admin/dashboard')}><Dashboard fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" className={getTextStyle('/admin/dashboard')}>Dashboard</Typography>} />
                </ListItemButton>

                {/* Content Management Group */}
                <ListItemButton onClick={() => setOpenContent(!openContent)} sx={{ borderRadius: '8px', mt: 2, transition: 'background-color 0.2s', '&:hover': { backgroundColor: '#1f2937' } }}>
                    <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><LibraryBooks fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" fontWeight="500">Content</Typography>} />
                    {openContent ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </ListItemButton>
                <Collapse in={openContent} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding className="pl-4 space-y-1 mt-1">
                        <ListItemButton onClick={() => navigate('/admin/levels')} sx={getItemStyle('/admin/levels')}>
                            <ListItemIcon sx={getIconStyle('/admin/levels')}><School fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/levels')}`}>Levels</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/topics')} sx={getItemStyle('/admin/topics')}>
                            <ListItemIcon sx={getIconStyle('/admin/topics')}><Category fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/topics')}`}>Topics</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/vocabulary')} sx={getItemStyle('/admin/vocabulary')}>
                            <ListItemIcon sx={getIconStyle('/admin/vocabulary')}><Translate fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/vocabulary')}`}>Vocabulary</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/tests')} sx={getItemStyle('/admin/tests')}>
                            <ListItemIcon sx={getIconStyle('/admin/tests')}><Quiz fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/tests')}`}>Tests</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/questions')} sx={getItemStyle('/admin/questions')}>
                            <ListItemIcon sx={getIconStyle('/admin/questions')}><HelpOutline fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/questions')}`}>Questions</Typography>} />
                        </ListItemButton>
                    </List>
                </Collapse>

                {/* User Management Group */}
                <ListItemButton onClick={() => setOpenUsers(!openUsers)} sx={{ borderRadius: '8px', mt: 1, transition: 'background-color 0.2s', '&:hover': { backgroundColor: '#1f2937' } }}>
                    <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><PeopleAlt fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" fontWeight="500">Users</Typography>} />
                    {openUsers ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </ListItemButton>
                <Collapse in={openUsers} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding className="pl-4 space-y-1 mt-1">
                        <ListItemButton onClick={() => navigate('/admin/students')} sx={getItemStyle('/admin/students')}>
                            <ListItemIcon sx={getIconStyle('/admin/students')}><PersonOutline fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/students')}`}>Students</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/progress')} sx={getItemStyle('/admin/progress')}>
                            <ListItemIcon sx={getIconStyle('/admin/progress')}><Timeline fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/progress')}`}>Progress</Typography>} />
                        </ListItemButton>
                        <ListItemButton onClick={() => navigate('/admin/exam-results')} sx={getItemStyle('/admin/exam-results')}>
                            <ListItemIcon sx={getIconStyle('/admin/exam-results')}><AssignmentTurnedIn fontSize="small" /></ListItemIcon>
                            <ListItemText primary={<Typography variant="body2" className={`text-sm ${getTextStyle('/admin/exam-results')}`}>Exam Results</Typography>} />
                        </ListItemButton>
                    </List>
                </Collapse>

            </List>
        </div>
    );
}
