// app/layout.tsx
'use client';

import './globals.css';
import { ReactNode, useState } from 'react';
import NavigationSidebar from '../components/NavigationSidebar';
import React from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="font-sans">
        <NavigationSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main>{children}</main>
      </body>
    </html>
  );
}
