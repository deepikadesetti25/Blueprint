import React from 'react';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import SettingsForm from '../components/profile/SettingsForm';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { FiSettings, FiLock } from 'react-icons/fi';

export const Settings = () => {
  const { changePassword } = useAuth();
  const { showToast } = useNotifications();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const handlePasswordSubmit = async (data) => {
    try {
      await changePassword(data.currentPassword, data.newPassword);
      showToast('Password updated successfully.', 'success');
      reset();
    } catch (err) {
      showToast('Failed to update password.', 'danger');
    }
  };

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-grow flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />

        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-left max-w-4xl">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <FiSettings className="text-blue-600" size={20} />
              Portal Configurations
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Customize default rules, notification rules, and password parameters.
            </p>
          </div>

          {/* Preferences Settings form */}
          <SettingsForm />

          {/* Password Settings Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5">
            <h4 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
              <FiLock />
              <span>Change Security Password</span>
            </h4>
            
            <form onSubmit={handleSubmit(handlePasswordSubmit)} className="flex flex-col gap-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.currentPassword}
                  {...register('currentPassword', { required: 'Current password is required' })}
                />
                <Input
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.newPassword}
                  {...register('newPassword', {
                    required: 'New password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit">Update Password</Button>
              </div>
            </form>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Settings;
