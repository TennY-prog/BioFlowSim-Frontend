import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout: React.FC = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{
                flex: 1,
                marginLeft: '260px',
                padding: 'var(--spacing-xl)',
                maxWidth: '1600px',
                margin: '0 auto 0 260px',
                width: 'calc(100% - 260px)'
            }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
