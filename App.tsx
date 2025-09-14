
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Helmet, HelmetProvider } from 'react-helmet-async';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CreateElectionPage from './pages/CreateElectionPage';
import ElectionPage from './pages/ElectionPage';
import DashboardPage from './pages/DashboardPage';

const App: React.FC = () => {
    return (
        <HelmetProvider>
            <HashRouter>
                <Helmet>
                    <title>Pawletics.org</title>
                    <meta name="description" content="The best pet elections on the web!" />
                </Helmet>
                <div className="flex flex-col min-h-screen font-sans">
                    <Header />
                    <main className="flex-grow container mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/create" element={<CreateElectionPage />} />
                            <Route path="/election/:id" element={<ElectionPage />} />
                            <Route path="/dashboard" element={<DashboardPage />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
                <Toaster position="bottom-right" />
            </HashRouter>
        </HelmetProvider>
    );
};

export default App;
