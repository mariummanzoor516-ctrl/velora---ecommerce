import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Dataset, AgentFindings } from '../types';

interface AppContextProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  dataset: Dataset | null;
  setDataset: (data: Dataset | null) => void;
  findings: AgentFindings;
  setFindings: (findings: AgentFindings) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (status: boolean) => void;
  updateFinding: <K extends keyof AgentFindings>(key: K, data: AgentFindings[K]) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [apiKey, setApiKeyState] = useState('');
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [findings, setFindings] = useState<AgentFindings>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const storedKey = localStorage.getItem('lara_api_key');
    if (storedKey) {
      setApiKeyState(storedKey);
    }
  }, []);

  const setApiKey = (key: string) => {
    setApiKeyState(key);
    localStorage.setItem('lara_api_key', key);
  };

  const updateFinding = <K extends keyof AgentFindings>(key: K, data: AgentFindings[K]) => {
    setFindings(prev => ({ ...prev, [key]: data }));
  };

  return (
    <AppContext.Provider
      value={{
        apiKey,
        setApiKey,
        dataset,
        setDataset,
        findings,
        setFindings,
        isAnalyzing,
        setIsAnalyzing,
        updateFinding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
