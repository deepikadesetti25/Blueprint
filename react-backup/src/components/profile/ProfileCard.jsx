import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Avatar from '../common/Avatar';
import { FiEdit2, FiSave, FiX, FiCheck } from 'react-icons/fi';

export const ProfileCard = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotifications();
  
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || 'Jane Doe');
  const [email, setEmail] = useState(user?.email || 'jane.doe@apex.com');
  const [company, setCompany] = useState(user?.company || 'Apex Design Group');
  const [role, setRole] = useState(user?.role || 'Lead Auditor');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({ name, email, company, role });
      setIsEditing(false);
      showToast('Profile updated successfully.', 'success');
    } catch (err) {
      showToast('Failed to update profile.', 'danger');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setCompany(user?.company || '');
    setRole(user?.role || '');
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden text-left flex flex-col">
      {/* Top Banner Accent */}
      <div className="h-28 bg-gradient-to-r from-blue-600 to-blue-400 relative" />

      {/* Avatar overlay */}
      <div className="px-6 pb-6 relative flex flex-col gap-4">
        <div className="flex items-end justify-between -mt-10">
          <Avatar name={user?.name || name} size="xl" className="ring-4 ring-white shadow-md bg-white" />
          
          {!isEditing ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5"
            >
              <FiEdit2 size={13} />
              <span>Edit Profile</span>
            </Button>
          ) : (
            <div className="flex items-center gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCancel}
                disabled={isSaving}
                className="flex items-center gap-1.5"
              >
                <FiX size={13} />
                <span>Cancel</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-1.5"
              >
                {isSaving ? 'Saving...' : (
                  <>
                    <FiSave size={13} />
                    <span>Save</span>
                  </>
                )}
              </Button>
            </div>
          )}
        </div>

        {/* Info Grid / Form */}
        {!isEditing ? (
          <div className="flex flex-col gap-4 mt-2">
            <div>
              <h3 className="text-base font-black text-slate-800 leading-none">{user?.name}</h3>
              <p className="text-xs text-slate-400 font-semibold mt-1">{user?.role} at {user?.company}</p>
            </div>
            
            <div className="h-px bg-slate-100" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">Email Address</span>
                <span className="font-semibold text-slate-700">{user?.email}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">Account ID</span>
                <span className="font-semibold text-slate-700 font-mono">{user?.id || 'usr-default'}</span>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="flex flex-col gap-4 mt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <Input
                label="Job Role Title"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
