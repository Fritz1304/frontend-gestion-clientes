import React from 'react';

export const HeaderComponent = () => {
  return (
    <div>
      <header className="bg-white border-gray-200 dark:bg-gray-400">
        <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
          <a href="/" className="text-2xl font-semibold hover:text-amber-400 transition duration-300 ease-in-out transform hover:scale-105">
            Gestion de Clientes
          </a>
          <nav className="flex space-x-4">
            <a href="/about" className="hover:text-gray-300 transition duration-300 ease-in-out transform hover:scale-105">About</a>
            <a href="/services" className="hover:text-gray-300 transition duration-300 ease-in-out transform hover:scale-105">Services</a>
            <a href="/contact" className="hover:text-gray-300 transition duration-300 ease-in-out transform hover:scale-105">Contact</a>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default HeaderComponent;