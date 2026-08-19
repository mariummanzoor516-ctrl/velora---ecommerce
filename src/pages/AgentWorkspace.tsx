import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  analyzeWithLeadAgent, 
  analyzeAutonomyEvidence, 
  analyzeReflectionInterpretation, 
  analyzeStrategiesMeasurement, 
  analyzeTheoryConnection, 
  analyzeReviewAgent 
} from '../services/ai';
import { Brain, FileSearch, Lightbulb, BarChart, BookOpen, ShieldAlert, CheckCircle, Loader, ArrowRight } from 'lucide-react';

export const AgentWorkspace: React.FC = () => {
  const { apiKey, dataset, findings, updateFinding, isAnalyzing, setIsAnalyzing } = useAppContext();
  const navigate = useNavigate();

  const [agentStatus, setAgentStatus] = useState<Record<string, 'idle' | 'running' | 'done' | 'error'>>({
    lead: findings.leadSummary ? 'done' : 'idle',
    autonomy: findings.autonomy ? 'done' : 'idle',
    reflection: findings.reflection ? 'done' : 'idle',
    strategies: findings.strategies ? 'done' : 'idle',
    theory: findings.theory ? 'done' : 'idle',
    review: findings.review ? 'done' : 'idle',
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runAnalysis = async () => {
    if (!apiKey || !dataset) {
      alert('Please ensure API Key is set and Data is loaded.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);
    
    const updateStatus = (agent: string, status: 'running' | 'done' | 'error') => {
      setAgentStatus(prev => ({ ...prev, [agent]: status }));
    };

    const text = dataset.content;

    const runAgent = async (
      agentId: string, 
      apiCall: (key: string, text: string) => Promise<any>, 
      findingKey: keyof typeof findings
    ) => {
      updateStatus(agentId, 'running');
      try {
        const res = await apiCall(apiKey, text);
        updateFinding(findingKey, res as any);
        updateStatus(agentId, 'done');
      } catch (err: any) {
        updateStatus(agentId, 'error');
        setErrorMessage(prev => prev ? prev + ` | ${agentId}: ${err.message}` : `${agentId}: ${err.message}`);
      }
    };

    try {
      // Run them concurrently
      await Promise.allSettled([
        runAgent('lead', analyzeWithLeadAgent, 'leadSummary'),
        runAgent('autonomy', analyzeAutonomyEvidence, 'autonomy'),
        runAgent('reflection', analyzeReflectionInterpretation, 'reflection'),
        runAgent('strategies', analyzeStrategiesMeasurement, 'strategies'),
        runAgent('theory', analyzeTheoryConnection, 'theory'),
        runAgent('review', analyzeReviewAgent, 'review')
      ]);
    } finally {
      setIsAnalyzing(false); 
    }
  };

  const agents = [
    { id: 'lead', name: 'Lead Agent', icon: Brain, color: 'var(--color-primary)', desc: 'Coordinates analysis and assigns tasks' },
    { id: 'autonomy', name: 'Autonomy Agent', icon: FileSearch, color: 'var(--color-accent-teal)', desc: 'Detects self-directed learning behaviors' },
    { id: 'reflection', name: 'Reflection Agent', icon: Lightbulb, color: 'var(--color-accent-gold)', desc: 'Interprets reflective thinking' },
    { id: 'strategies', name: 'Strategies Agent', icon: BarChart, color: 'var(--color-info)', desc: 'Measures learning strategy frequency' },
    { id: 'theory', name: 'Theory Agent', icon: BookOpen, color: 'var(--color-secondary)', desc: 'Connects findings to AL theory' },
    { id: 'review', name: 'Review Agent', icon: ShieldAlert, color: 'var(--color-error)', desc: 'Challenges findings and detects ambiguity' },
  ];

  const allDone = Object.values(agentStatus).every(s => s === 'done');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
        <div>
          <h2 className="page-title" style={{ marginBottom: 'var(--spacing-2)' }}>Visible Agent Team</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>The multi-agent system analyzing the dataset.</p>
        </div>
        {!allDone ? (
          <button className="btn-primary" onClick={runAnalysis} disabled={isAnalyzing || !dataset || !apiKey}>
            {isAnalyzing ? 'Agents Analyzing...' : 'Start Team Analysis'}
          </button>
        ) : (
          <button className="btn-primary" onClick={() => navigate('/evidence')}>
            View Findings <ArrowRight size={18} />
          </button>
        )}
      </div>

      {errorMessage && (
        <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-6)' }}>
          <div style={{ fontWeight: 'bold', marginBottom: 'var(--spacing-2)' }}>Analysis Errors:</div>
          <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.9rem' }}>{errorMessage}</div>
        </div>
      )}

      {(!apiKey || !dataset) && (
        <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-6)' }}>
          Please ensure you have loaded a dataset and configured your API key.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-6)' }}>
        {agents.map(agent => {
          const Icon = agent.icon;
          const status = agentStatus[agent.id];
          
          return (
            <div key={agent.id} className="card" style={{ display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
              {status === 'running' && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: '#e2e8f0', overflow: 'hidden' }}>
                  <div style={{ width: '50%', height: '100%', backgroundColor: agent.color, animation: 'loading 1s infinite linear' }} />
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-4)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                  <div style={{ backgroundColor: `${agent.color}15`, padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)', color: agent.color }}>
                    <Icon size={24} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{agent.name}</h3>
                </div>
                
                {status === 'done' && <CheckCircle style={{ color: 'var(--color-success)' }} />}
                {status === 'running' && <Loader className="animate-spin" style={{ color: agent.color }} />}
                {status === 'error' && <ShieldAlert style={{ color: 'var(--color-error)' }} />}
              </div>
              
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', flex: 1 }}>{agent.desc}</p>
              
              <div style={{ marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid #e2e8f0', fontSize: '0.85rem', fontWeight: 600, color: status === 'done' ? 'var(--color-success)' : status === 'running' ? 'var(--color-info)' : 'var(--color-text-muted)' }}>
                Status: {status.toUpperCase()}
              </div>
            </div>
          );
        })}
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
