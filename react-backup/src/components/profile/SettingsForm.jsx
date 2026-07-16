import React, { useState } from 'react';
import Button from '../common/Button';
import Select from '../common/Select';
import { useNotifications } from '../../context/NotificationContext';

export const SettingsForm = () => {
  const { showToast } = useNotifications();
  const [lang, setLang] = useState('en');
  const [defaultStd, setDefaultStd] = useState('IBC-2024');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSaving(false);
    showToast('Application configurations saved.', 'success');
  };

  const stdOptions = [
    { value: 'IBC-2024', label: 'IBC 2024 (International Building Code)' },
    { value: 'NFPA-101', label: 'NFPA 101 (Life Safety Code)' },
    { value: 'ADA-2010', label: 'ADA 2010 (Accessibility Standards)' },
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-5">
      <h4 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2">Application Preferences</h4>

      <div className="flex flex-col gap-4">
        {/* Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Preferred Language"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            options={[
              { value: 'en', label: 'English (US)' },
              { value: 'es', label: 'Español' },
              { value: 'fr', label: 'Français' },
            ]}
          />
          <Select
            label="Default Code Standard Reference"
            value={defaultStd}
            onChange={(e) => setDefaultStd(e.target.value)}
            options={stdOptions}
          />
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-3.5 mt-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alerts Notifications</span>
          
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <div className="flex flex-col text-xs">
              <span className="font-bold text-slate-700">Email Audit Reports</span>
              <span className="text-slate-400 text-[10px]">Deliver a copy of compliance report PDF to my email when audit runs</span>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer select-none mt-1">
            <input
              type="checkbox"
              checked={pushAlerts}
              onChange={(e) => setPushAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <div className="flex flex-col text-xs">
              <span className="font-bold text-slate-700">Real-Time Event Toasts</span>
              <span className="text-slate-400 text-[10px]">Show desktop visual pop-ups when checking errors completes</span>
            </div>
          </label>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4 flex justify-end">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving Configurations...' : 'Save Settings'}
        </Button>
      </div>
    </form>
  );
};

export default SettingsForm;
