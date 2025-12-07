import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Income } from './components/sections/Income';
import { Insurance } from './components/sections/Insurance';
import { Spending } from './components/sections/Spending';
import { Savings } from './components/sections/Savings';
import { Loans } from './components/sections/Loans';
import { Investment } from './components/sections/Investment';

function App() {
  return (
    <div className="min-h-screen bg-darkBg text-white selection:bg-neonBlue/30 overflow-x-hidden font-sans">
      <Navbar />

      <main className="relative z-0">
        {/* Global Background Elements */}
        {/* <div className="fixed inset-0 bg-[url('/grid-pattern.svg')] opacity-5 pointer-events-none z-0" /> */}

        <Hero />
        <Income />
        <Insurance />
        <Spending />
        <Savings />
        <Loans />
        <Investment />
      </main>

      <footer className="bg-black py-8 border-t border-gray-900 mt-20">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Finance Tracker. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
