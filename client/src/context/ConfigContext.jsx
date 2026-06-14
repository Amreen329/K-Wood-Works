import { createContext, useContext, useEffect, useState } from 'react';
import { getConfig } from '../services/api';

const defaultConfig = {
  businessName: 'K Wood Works',
  phone: '+919876543210',
  whatsapp: '919876543210',
  email: 'contact@carpentry.com',
  instagram: '',
};

const ConfigContext = createContext(defaultConfig);

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(defaultConfig);

  useEffect(() => {
    getConfig()
      .then((res) => setConfig((c) => ({ ...c, ...res.data })))
      .catch((err) => {
        console.warn(
          'Could not load business config from API. Check that the server is running and VITE_API_PORT matches server PORT.',
          err?.message
        );
      });
  }, []);

  return <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>;
}

export const useConfig = () => useContext(ConfigContext);

export const whatsappLink = (number, message = '') => {
  const text = encodeURIComponent(message);
  return `https://wa.me/${number.replace(/\D/g, '')}${text ? `?text=${text}` : ''}`;
};
