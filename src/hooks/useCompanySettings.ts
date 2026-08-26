import { useState, useEffect } from 'react';
import { CompanySettings } from '../types';
import { getCompanySettings } from '../lib/firebase';
import { initialSettings } from '../lib/initialData';

export function useCompanySettings() {
  const [settings, setSettings] = useState<CompanySettings>(() => {
    const cached = localStorage.getItem('qiffie_settings_v1');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (_) {}
    }
    return initialSettings;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        const data = await getCompanySettings();
        if (isMounted) {
          setSettings(data);
          setLoading(false);
        }
      } catch (err) {
        console.warn('Failed to load dynamic settings:', err);
        if (isMounted) setLoading(false);
      }
    };

    loadSettings();

    const handleSettingsUpdated = () => {
      const cached = localStorage.getItem('qiffie_settings_v1');
      if (cached) {
        try {
          setSettings(JSON.parse(cached));
        } catch (_) {}
      } else {
        loadSettings();
      }
    };

    window.addEventListener('qiffie_settings_updated', handleSettingsUpdated);
    window.addEventListener('storage', handleSettingsUpdated);

    return () => {
      isMounted = false;
      window.removeEventListener('qiffie_settings_updated', handleSettingsUpdated);
      window.removeEventListener('storage', handleSettingsUpdated);
    };
  }, []);

  return { settings, loading };
}
