import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, InputAdornment, IconButton, Button, Typography, Link, Box, CircularProgress, Snackbar, Alert } from '@mui/material';
import { HeadsetMic, Visibility, VisibilityOff } from '@mui/icons-material';
import { registerLearner } from '@/services/authService';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTogglePassword = () => setShowPassword((prev) => !prev);
    const handleToggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.firstName || !formData.lastName || !formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError("Email không hợp lệ!");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Mật khẩu xác nhận không khớp!");
            return;
        }

        setIsLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            const payload = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                username: formData.username,
                email: formData.email,
                password: formData.password
            };

            const res = await registerLearner(payload);
            if (res.data.success) {
                setSuccessMsg("Đăng ký thành công! Đang chuyển hướng đến trang đăng nhập...");
                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            }
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex bg-gradient-to-br from-blue-100 to-purple-100 font-sans relative overflow-hidden">

            {/* Background Decorators */}
            <div className="absolute top-10 left-10 text-9xl text-blue-200/30 select-none font-bold rotate-12 z-0">あ</div>
            <div className="absolute bottom-20 right-10 text-9xl text-purple-200/30 select-none font-bold -rotate-12 z-0">語</div>

            {/* Main Content Area */}
            <div className="w-full max-w-5xl m-auto flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl relative z-10 overflow-hidden">

                {/* Left Side: Branding Section */}
                <div className="md:w-5/12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10 flex flex-col justify-center items-center relative">
                    <div className="absolute inset-0 bg-black/10 z-0 pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-lg">
                            <HeadsetMic className="text-white" sx={{ fontSize: 40 }} />
                        </div>
                        <Typography variant="h4" fontWeight="800" className="mb-4 tracking-wide">
                            NIHONGO
                        </Typography>
                        <Typography variant="body1" className="text-blue-100 mb-8 opacity-90 max-w-xs">
                            Tạo tài khoản miễn phí để bắt đầu luyện nghe tiếng Nhật.
                        </Typography>
                    </div>
                </div>

                {/* Right Side: Register Form */}
                <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white">
                    <div className="mb-8">
                        <Typography variant="h5" fontWeight="800" className="text-gray-900 mb-2">
                            Tạo tài khoản
                        </Typography>
                        <Typography variant="body2" className="text-gray-500">
                            Tham gia cùng chúng tôi để nâng cao kỹ năng nghe.
                        </Typography>
                    </div>

                    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                        <div className="flex gap-4">
                            <TextField
                                fullWidth
                                placeholder="Tên (First Name)"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                variant="outlined"
                                size="medium"
                                required
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: '#f8fafc',
                                        '& fieldset': { borderColor: '#e2e8f0' },
                                        '&:hover fieldset': { borderColor: '#cbd5e1' },
                                        '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                    }
                                }}
                            />
                            <TextField
                                fullWidth
                                placeholder="Họ (Last Name)"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                variant="outlined"
                                size="medium"
                                required
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: '12px',
                                        backgroundColor: '#f8fafc',
                                        '& fieldset': { borderColor: '#e2e8f0' },
                                        '&:hover fieldset': { borderColor: '#cbd5e1' },
                                        '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                    }
                                }}
                            />
                        </div>

                        <TextField
                            fullWidth
                            placeholder="Username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            variant="outlined"
                            size="medium"
                            required
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                    backgroundColor: '#f8fafc',
                                    '& fieldset': { borderColor: '#e2e8f0' },
                                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                                    '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            placeholder="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            variant="outlined"
                            size="medium"
                            required
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                    backgroundColor: '#f8fafc',
                                    '& fieldset': { borderColor: '#e2e8f0' },
                                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                                    '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            placeholder="Password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={handleChange}
                            variant="outlined"
                            size="medium"
                            required
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={handleTogglePassword} edge="end" size="small" className="text-gray-400">
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                    backgroundColor: '#f8fafc',
                                    '& fieldset': { borderColor: '#e2e8f0' },
                                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                                    '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                }
                            }}
                        />

                        <TextField
                            fullWidth
                            placeholder="Confirm Password"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            variant="outlined"
                            size="medium"
                            required
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={handleToggleConfirmPassword} edge="end" size="small" className="text-gray-400">
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                    backgroundColor: '#f8fafc',
                                    '& fieldset': { borderColor: '#e2e8f0' },
                                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                                    '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                                }
                            }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            disabled={isLoading}
                            variant="contained"
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                            sx={{
                                borderRadius: '12px',
                                py: 1.5,
                                mt: 2,
                                textTransform: 'none',
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.39)',
                                ...(isLoading && { opacity: 0.7 })
                            }}
                        >
                            {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Tạo tài khoản'}
                        </Button>

                        <div className="text-center mt-4">
                            <Typography variant="body2" className="text-gray-500">
                                Bạn đã có tài khoản?{' '}
                                <Link
                                    component="button"
                                    type="button"
                                    variant="body2"
                                    underline="hover"
                                    onClick={() => navigate('/login')}
                                    className="font-semibold text-blue-600"
                                >
                                    Đăng nhập
                                </Link>
                            </Typography>
                        </div>
                    </form>

                </div>
            </div>

            <Snackbar
                open={!!error}
                autoHideDuration={6000}
                onClose={() => setError('')}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={() => setError('')} severity="error" sx={{ width: '100%' }}>
                    {error}
                </Alert>
            </Snackbar>

            <Snackbar
                open={!!successMsg}
                autoHideDuration={6000}
                onClose={() => setSuccessMsg('')}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={() => setSuccessMsg('')} severity="success" sx={{ width: '100%' }}>
                    {successMsg}
                </Alert>
            </Snackbar>
        </div>
    );
}
