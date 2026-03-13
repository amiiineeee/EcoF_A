import React from 'react';

export default function HelloReact() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 mb-4">
                Hello React!
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300">
                React + Laravel + Vite integration successful.
            </p>
            <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition duration-300">
                Get Started
            </button>
        </div>
    );
}
