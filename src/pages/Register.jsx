import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { FiLock, FiCpu } from 'react-icons/fi';

export const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { register: signup } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await signup(data.email, data.name, data.password);
      showToast('Registration successful.', 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast('Registration failed.', 'danger');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white max-w-4xl w-full rounded-2xl border border-slate-200 shadow-glass overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Form Panel */}
        <div className="p-8 flex flex-col justify-center text-left">
          <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-lg">
              A
            </div>
            <span className="font-bold text-slate-800 tracking-wide text-sm">CodeAuditor AI</span>
          </div>

          <h2 className="text-xl font-black text-slate-900 leading-tight">Create an account</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">Gain access to advanced municipal compliance audit tools.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              placeholder="Jane Doe"
              error={errors.name}
              {...register('name', { required: 'Full name is required' })}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="jane.doe@company.com"
              error={errors.email}
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />

            <label className="flex items-start gap-2.5 cursor-pointer text-[11px] text-slate-500 font-semibold mt-1">
              <input type="checkbox" required className="w-4 h-4 rounded text-blue-600 border-slate-350 focus:ring-blue-500 mt-0.5" />
              <span>I agree to the Terms of Service and Privacy Policy guidelines.</span>
            </label>

            <Button type="submit" disabled={isLoading} className="mt-2 py-2.5 font-bold">
              {isLoading ? 'Creating Account...' : 'Register'}
            </Button>
          </form>

          <p className="text-xs text-slate-500 text-center mt-6">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:text-blue-800 transition-colors">
              Sign In Here
            </Link>
          </p>
        </div>

        {/* Right Info Panel */}
        <div className="bg-slate-50 p-8 hidden md:flex flex-col justify-between items-center text-center relative border-l border-slate-200 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
          
          <div className="w-full flex items-center justify-end text-slate-400">
            <FiLock size={16} />
          </div>

          <div className="relative flex flex-col items-center gap-4 z-10 py-10">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm border border-blue-150 animate-pulse">
              <FiCpu size={32} />
            </div>
            <h3 className="text-sm font-black text-slate-800">Compliance Auditing Platform</h3>
            <p className="text-xs text-slate-500 max-w-[240px] leading-relaxed">
              Verify designs against fire egress and accessibility codes in one unified web dashboard.
            </p>
          </div>

          <span className="text-[10px] text-slate-400 font-semibold select-none z-10">
            Secure client encryption logs.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;
