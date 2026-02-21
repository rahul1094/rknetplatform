import React from 'react';
import { Layout, Menu, Button, Dropdown } from 'antd';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const { Header } = Layout;

export function Navbar() {
    const { isAuthenticated, logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const userMenu = {
        items: [
            {
                key: 'profile',
                label: 'My Profile',
                icon: <User size={16} />,
            },
            {
                key: 'logout',
                label: 'Log Out',
                icon: <LogOut size={16} />,
                onClick: handleLogout,
            },
        ],
    };

    return (
        <Header className="sticky top-0 z-50 flex items-center justify-between px-6 bg-white border-b border-gray-200">
            <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-2 text-[#003A70] hover:text-[#002b5e]">
                    <BookOpen size={28} className="text-[#003A70]" />
                    <span className="text-2xl font-bold tracking-tight">RKNET</span>
                </Link>

                <nav className="hidden md:flex gap-6">
                    <Link to="/paper-1" className={`text-base font-medium ${location.pathname === '/paper-1' ? 'text-[#003A70]' : 'text-gray-600 hover:text-[#003A70]'}`}>
                        Paper 1
                    </Link>
                    <Link to="/paper-2" className={`text-base font-medium ${location.pathname === '/paper-2' ? 'text-[#003A70]' : 'text-gray-600 hover:text-[#003A70]'}`}>
                        Paper 2
                    </Link>
                    <Link to="/dashboard" className={`text-base font-medium ${location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/test') ? 'text-[#003A70]' : 'text-gray-600 hover:text-[#003A70]'}`}>
                        Free Mock Test
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-4">
                {isAuthenticated ? (
                    <>
                        <Link to="/dashboard">
                            <Button type="default" className="border-[#003A70] text-[#003A70]">
                                Dashboard
                            </Button>
                        </Link>
                        <Dropdown menu={userMenu} placement="bottomRight">
                            <div className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-[#003A70]">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#003A70] font-bold">
                                    {user?.name.charAt(0)}
                                </div>
                            </div>
                        </Dropdown>
                    </>
                ) : (
                    <>
                        <Link to="/login">
                            <Button type="text" className="font-medium text-gray-600 hover:text-[#003A70]">
                                Log In
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button type="primary" className="font-medium h-9 px-6 bg-[#003A70]">
                                Sign Up
                            </Button>
                        </Link>
                    </>
                )}
            </div>
        </Header>
    );
}
