import React, { useState } from 'react';
import {
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Typography,
    Link
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useLoginForm } from '../hooks/useLoginForm';

export default function LoginForm() {
    const { formData, errors, isSubmitting, handleChange, handleSubmit } = useLoginForm();
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 w-full">
            <TextField
                fullWidth
                id="email"
                name="email"
                label="Email Address"
                variant="outlined"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                autoComplete="email"
                autoFocus
            />

            <TextField
                fullWidth
                id="password"
                name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                variant="outlined"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                autoComplete="current-password"
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                            >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
            />

            <div className="flex items-center justify-between -mt-2">
                <FormControlLabel
                    control={
                        <Checkbox
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                            color="primary"
                        />
                    }
                    label={
                        <Typography variant="body2" className="text-gray-600">
                            Remember me
                        </Typography>
                    }
                />
                <Link
                    href="#"
                    variant="body2"
                    underline="hover"
                    className="text-blue-600 font-medium"
                >
                    Forgot password?
                </Link>
            </div>

            <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isSubmitting}
                sx={{
                    py: 1.5,
                    mt: 1,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1rem',
                    fontWeight: 600,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    }
                }}
                className="bg-blue-600 hover:bg-blue-700"
            >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>

            <div className="text-center mt-2">
                <Typography variant="body2" className="text-gray-600">
                    Don't have an account?{' '}
                    <Link
                        href="#"
                        variant="body2"
                        underline="hover"
                        className="text-blue-600 font-medium"
                    >
                        Register here
                    </Link>
                </Typography>
            </div>
        </form>
    );
}
