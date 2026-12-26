import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ApiStatusContext = createContext(null);

export const apiStatusBridge = {
  notifyMock: () => {},
  notifyLive: () => {},
};

export function ApiStatusProvider({ children }) {
  const [usingMock, setUsingMock] = useState(false);
  const [lastEndpoint, setLastEndpoint] = useState(null);

  const notifyMock = useCallback((endpoint) => {
    setUsingMock(true);
    if (endpoint) setLastEndpoint(endpoint);
  }, []);

  const notifyLive = useCallback((endpoint) => {
    setUsingMock(false);
    if (endpoint) setLastEndpoint(endpoint);
  }, []);

  useEffect(() => {
    apiStatusBridge.notifyMock = notifyMock;
    apiStatusBridge.notifyLive = notifyLive;
    return () => {
      apiStatusBridge.notifyMock = () => {};
      apiStatusBridge.notifyLive = () => {};
    };
  }, [notifyMock, notifyLive]);

  return (
    <ApiStatusContext.Provider value={{ usingMock, lastEndpoint, notifyMock, notifyLive }}>
      {children}
    </ApiStatusContext.Provider>
  );
}

export function useApiStatus() {
  const ctx = useContext(ApiStatusContext);
  if (!ctx) throw new Error('useApiStatus must be used inside ApiStatusProvider');
  return ctx;
}
