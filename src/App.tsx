import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

// Layouts and Wrappers
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

// Pages (These will be imported once created, using placeholders for now to satisfy imports)
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { MockTest } from './pages/MockTest';

function AppContent() {
    const location = useLocation();
    // Hide navbar on the mock test page to simulate a real exam environment
    const isTestPage = location.pathname.startsWith('/test');

    return (
        <div className="min-h-screen flex flex-col pt-0 bg-[#f8fafc]">
            {!isTestPage && <Navbar />}
            <main className="flex-grow flex flex-col">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/test/:testId"
                        element={
                            <ProtectedRoute>
                                <MockTest />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;
