
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Campaigns } from './pages/Campaigns';
import { Contacts } from './pages/Contacts';
import { Settings } from './pages/Settings';
import { CreateCampaign } from './pages/CreateCampaign';

type Page = 'dashboard' | 'campaigns' | 'create-campaign' | 'contacts' | 'settings';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigateToCreate={() => setCurrentPage('create-campaign')} />;
      case 'campaigns':
        return <Campaigns onNavigateToCreate={() => setCurrentPage('create-campaign')} />;
      case 'create-campaign':
        return <CreateCampaign onCancel={() => setCurrentPage('campaigns')} />;
      case 'contacts':
        return <Contacts />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigateToCreate={() => setCurrentPage('create-campaign')} />;
    }
  };

  return (
    <Layout activePage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
