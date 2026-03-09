import React from 'react';
import { Paper, Typography } from '@mui/material';
import LoginForm from '../components/LoginForm';

/**
 * Root Login Page Layout
 * Bootstraps the visual centering logic and gradient background.
 */
export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-100 p-4">
            <Paper
                elevation={0}
                className="w-full max-w-md p-8 sm:p-10 rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100/50 bg-white"
            >
                <div className="text-center mb-8">
                    <Typography
                        variant="h4"
                        component="h1"
                        sx={{ fontWeight: 800 }}
                        className="text-slate-800 tracking-tight"
                    >
                        Welcome Back
                    </Typography>
                    <Typography
                        variant="body1"
                        className="text-slate-500 mt-2"
                    >
                        Please enter your details to sign in.
                    </Typography>
                </div>

                <LoginForm />

            </Paper>
        </div>
    );
}
