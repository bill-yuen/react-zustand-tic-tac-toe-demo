import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
        <h1 className="text-5xl font-bold text-center mb-6 text-gray-800">Tic-Tac-Toe</h1>
        
        <p className="text-xl text-center mb-8 text-gray-600">
          Welcome to the ultimate Tic-Tac-Toe game! Built with React and Zustand for a seamless gaming experience.
        </p>
        
        <div className="flex flex-col items-center gap-4">
          <Link
            to="/game"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-2xl font-bold rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            Play Game
          </Link>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 w-full">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">Player X</h3>
              <p className="text-gray-600">Starts the game</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-2 text-gray-600">Draw</h3>
              <p className="text-gray-600">When no one wins</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-2 text-red-600">Player O</h3>
              <p className="text-gray-600">Second to play</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
