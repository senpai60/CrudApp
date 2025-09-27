// src/components/TaskCard.jsx

import React from 'react';

function TaskCard({ heading, content }) {
  return (
    // Card container: sets width, background, padding, and rounded corners.
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-6 w-full sm:w-80 flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-3">{heading}</h3>
      
      {/* The 'line-clamp-3' class will truncate the text after 3 lines */}
      <p className="text-zinc-400 mb-4 flex-grow line-clamp-3">
        {content}
      </p>

      {/* "Read More" link at the bottom */}
      <a href="#" className="text-blue-500 hover:text-blue-400 font-semibold mt-auto">
        Read More &rarr;
      </a>
    </div>
  );
}

export default TaskCard;