import React from 'react';

const ChessGame = () => {
    return (
        <div className="w-full py-16 bg-base-200 flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-8">Play Chess</h2>
            <div className="bg-base-300 p-8 rounded-2xl shadow-xl flex flex-col items-center">
                <div className="grid grid-cols-8 grid-rows-8 border-4 border-base-content/20 rounded-lg overflow-hidden w-64 h-64 sm:w-96 sm:h-96">
                    {/* Simple visual chessboard pattern generator */}
                    {Array.from({ length: 64 }).map((_, i) => {
                        const row = Math.floor(i / 8);
                        const col = i % 8;
                        const isDark = (row + col) % 2 === 1;
                        return (
                            <div key={i} className={`w-full h-full ${isDark ? 'bg-primary/40' : 'bg-base-100'}`}></div>
                        );
                    })}
                </div>
                <p className="mt-6 text-xl opacity-75 animate-pulse">Waiting for opponent...</p>
            </div>
        </div>
    );
};

export default ChessGame;
