import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Upload, 
  FileText, 
  Users, 
  Search, 
  BarChart2, 
  BookOpen, 
  FileCheck, 
  AlertTriangle, 
  Settings 
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Project Home', icon: Home },
  { path: '/input', label: 'Data Input', icon: Upload },
  { path: '/preview', label: 'Data Preview', icon: FileText },
  { path: '/agents', label: 'Agent Workspace', icon: Users },
  { path: '/evidence', label: 'Evidence Viewer', icon: Search },
  { path: '/quantitative', label: 'Quantitative Dashboard', icon: BarChart2 },
  { path: '/theory', label: 'Theory Verification', icon: BookOpen },
  { path: '/report', label: 'Final Report', icon: FileCheck },
  { path: '/limitations', label: 'Limitations & Review', icon: AlertTriangle },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">LARA</h1>
        <p className="sidebar-subtitle">Learner Autonomy Reflection Analyzer</p>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon className="nav-icon" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
