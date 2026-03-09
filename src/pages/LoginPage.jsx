import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    TextField,
    InputAdornment,
    IconButton,
    Button,
    Typography,
    Link,
    CircularProgress,
    Snackbar,
    Alert
} from '@mui/material';
import {
    HeadsetMic,
    Visibility,
    VisibilityOff
} from '@mui/icons-material';
import { adminLogin } from '@/services/adminAuthService';
import { loginLearner } from '@/services/authService';

export default function LoginPage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('learner'); // 'learner' or 'admin'
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    React.useEffect(() => {
        const adminToken = sessionStorage.getItem("adminToken");
        if (adminToken) {
            navigate("/admin/dashboard");
        } else {
            const learnerToken = sessionStorage.getItem("learnerToken");
            if (learnerToken) {
                navigate("/learner/home");
            }
        }
    }, [navigate]);

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTogglePassword = () => setShowPassword((prev) => !prev);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.password) {
            setError('Vui lòng nhập đầy đủ Username và Password.');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const payload = {
                username: formData.username,
                password: formData.password
            };

            if (activeTab === 'learner') {
                const response = await loginLearner(payload);
                if (response.data.success) {
                    sessionStorage.setItem("learnerToken", response.data.data.accessToken);
                    localStorage.setItem("user", JSON.stringify(response.data.data));
                    navigate("/learner/home");
                }
            } else {
                const res = await adminLogin(payload);
                if (res.data.success) {
                    const token = res.data.data.accessToken;

                    // store token
                    sessionStorage.setItem("adminToken", token);

                    alert("Admin login successful");

                    // redirect to admin dashboard
                    navigate("/admin/dashboard");
                }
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
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden font-sans">

            {/* Subtle Japanese Background Decorators */}
            <div className="absolute top-10 left-10 text-9xl text-blue-200/30 select-none font-bold rotate-12">日</div>
            <div className="absolute bottom-20 right-10 text-9xl text-purple-200/30 select-none font-bold -rotate-12">語</div>
            <div className="absolute top-1/4 right-1/4 text-8xl text-pink-200/30 select-none font-bold rotate-45">聞</div>
            <div className="absolute bottom-1/4 left-1/4 text-8xl text-blue-200/30 select-none font-bold -rotate-6">本</div>
            {/* Main Container Card */}
            <div className="relative z-10 w-full max-w-[420px] bg-white rounded-3xl p-10 shadow-2xl shadow-blue-900/10">

                {/* Top Tab Switch */}
                <div className="flex w-full mb-8 border-b border-slate-100">
                    <button
                        onClick={() => setActiveTab('learner')}
                        className={`flex-1 pb-3 text-center font-semibold text-sm transition-colors ${activeTab === 'learner'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        Người học
                    </button>
                    <button
                        onClick={() => setActiveTab('admin')}
                        className={`flex-1 pb-3 text-center font-semibold text-sm transition-colors ${activeTab === 'admin'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        Quản trị
                    </button>
                </div>

                {/* Logo Section */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
                        <HeadsetMic className="text-blue-600" fontSize="large" />
                    </div>
                    <Typography variant="h5" component="h1" fontWeight="800" className="text-slate-800 tracking-wider">
                        NIHONGO
                    </Typography>
                    <Typography variant="body2" className="text-slate-500 mt-1">
                        Học tiếng Nhật qua âm thanh
                    </Typography>
                </div>

                {/* Login Form */}
                <form className="flex flex-col gap-4" onSubmit={handleLogin}>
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
                                borderRadius: '50px',
                                backgroundColor: '#f8fafc',
                                '& fieldset': { borderColor: 'transparent' },
                                '&:hover fieldset': { borderColor: '#e2e8f0' },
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
                                    <IconButton onClick={handleTogglePassword} edge="end" size="small" className="text-slate-400">
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '50px',
                                backgroundColor: '#f8fafc',
                                '& fieldset': { borderColor: 'transparent' },
                                '&:hover fieldset': { borderColor: '#e2e8f0' },
                                '&.Mui-focused fieldset': { borderColor: '#3b82f6' },
                            }
                        }}
                    />

                    {/* Forgot password */}
                    <div className="text-right">
                        <Link href="#" underline="hover" className="text-sm font-medium text-blue-600">
                            Quên mật khẩu?
                        </Link>
                    </div>

                    {/* Main Button */}
                    <Button
                        type="submit"
                        fullWidth
                        disabled={isLoading}
                        variant="contained"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                        sx={{
                            borderRadius: '50px',
                            py: 1.5,
                            mt: 2,
                            textTransform: 'none',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.39)',
                            ...(isLoading && { opacity: 0.7 })
                        }}
                    >
                        {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Bắt đầu hành trình'}
                    </Button>

                    {/* Register Link */}
                    <div className="text-center mt-6">
                        <Typography variant="body2" className="text-slate-500">
                            Bạn mới đến NIHONGO?{' '}
                            <Link
                                component="button"
                                type="button"
                                variant="body2"
                                underline="hover"
                                onClick={() => navigate('/register')}
                                className="font-semibold text-blue-600"
                            >
                                Tạo tài khoản miễn phí
                            </Link>
                        </Typography>
                    </div>
                </form>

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
        </div>
    );
}
