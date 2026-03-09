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
    HeadsetMic,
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
        borderRadius: '12px',
        py: 0.5,
        mb: path === '/admin/dashboard' ? 2 : 1,
        background: isActive(path) ? 'linear-gradient(90deg, #60a5fa, #3b82f6)' : 'transparent',
        color: isActive(path) ? '#ffffff' : '#1e293b',
        transition: 'all 0.2s ease',
        '& .MuiTypography-root': {
            fontWeight: 600,
            letterSpacing: '0.2px',
            color: 'inherit'
        },
        '& .MuiListItemIcon-root': {
            minWidth: 40,
            color: isActive(path) ? '#ffffff' : '#334155',
            transition: 'all 0.2s ease',
        },
        '&:hover': {
            background: isActive(path) ? 'linear-gradient(90deg, #60a5fa, #3b82f6)' : 'rgba(0,0,0,0.04)',
            color: isActive(path) ? '#ffffff' : '#0f172a',
            '& .MuiListItemIcon-root': {
                color: isActive(path) ? '#ffffff' : '#2563eb'
            }
        }
    });

    const getGroupItemStyle = () => ({
        borderRadius: '12px',
        color: '#1e293b',
        transition: 'all 0.2s ease',
        '& .MuiTypography-root': {
            fontWeight: 600,
            letterSpacing: '0.2px',
            color: 'inherit'
        },
        '& .MuiListItemIcon-root': {
            minWidth: 40,
            color: '#334155',
            transition: 'all 0.2s ease',
        },
        '&:hover': {
            background: 'rgba(0,0,0,0.04)',
            color: '#0f172a',
            '& .MuiListItemIcon-root': {
                color: '#2563eb'
            }
        }
    });

    const getIconStyle = (path) => ({});

    const getTextStyle = (path) => "";

    return (
        <div className="w-[280px] h-screen text-slate-800 flex flex-col flex-shrink-0 sticky top-0 overflow-y-auto" style={{ background: 'linear-gradient(180deg, #eff6ff 0%, #fdf2f8 100%)' }}>
            {/* Brand / Logo Area */}
            <div className="h-20 flex items-center px-6 border-b border-black/5 shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 shadow-inner shrink-0">
                    <HeadsetMic className="text-blue-600" fontSize="small" />
                </div>
                <Box>
                    <Typography variant="subtitle1" fontWeight="bold" className="text-slate-900 leading-tight">
                        NIHONGO
                    </Typography>
                    <Typography variant="caption" className="text-slate-600 font-medium">
                        Hệ thống quản trị
                    </Typography>
                </Box>
            </div>

            {/* Navigation Menu */}
            <List component="nav" className="flex-1 px-4 py-4 space-y-2">

                {/* Dashboard Active Item */}
                <ListItemButton
                    onClick={() => navigate('/admin/dashboard')}
                    sx={{ ...getItemStyle('/admin/dashboard'), py: 1 }}
                >
                    <ListItemIcon sx={getIconStyle('/admin/dashboard')}><Dashboard fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" className={getTextStyle('/admin/dashboard')}>Dashboard</Typography>} />
                </ListItemButton>

                {/* Content Management Group */}
                <ListItemButton onClick={() => setOpenContent(!openContent)} sx={{ ...getGroupItemStyle(), mt: 2 }}>
                    <ListItemIcon><LibraryBooks fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2">Content</Typography>} />
                    {openContent ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </ListItemButton>
                <Collapse in={openContent} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding className="pl-4 space-y-2 mt-2">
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
                <ListItemButton onClick={() => setOpenUsers(!openUsers)} sx={{ ...getGroupItemStyle(), mt: 2 }}>
                    <ListItemIcon><PeopleAlt fontSize="small" /></ListItemIcon>
                    <ListItemText primary={<Typography variant="body2">Users</Typography>} />
                    {openUsers ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </ListItemButton>
                <Collapse in={openUsers} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding className="pl-4 space-y-2 mt-2">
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
