// src/pages/CreateTask.jsx

import React, { useState } from 'react';
import TaskCard from '../components/TaskCard';

// Dummy data to simulate existing tasks.
// In a real app, this would come from your state or an API call.
const existingTasks = [
    { id: 1, heading: 'Setup Project Environment', content: 'Initialize the React project...' },
    { id: 2, heading: 'Design Authentication Flow', content: 'Plan the user authentication pages...' },
    { id: 3, heading: 'Build the API Service Layer', content: 'Create a dedicated service file...' },
    { id: 4, heading: 'Develop Dashboard UI', content: 'The main dashboard needs to be intuitive...' },
    { id: 5, heading: 'Implement State Management', content: 'Choose a state management solution...' },
    { id: 6, heading: 'Deploy to Staging', content: 'Configure the CI/CD pipeline for deployment...' },
];

function CreateTask() {
  // State to manage the form inputs
  const [heading, setHeading] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the browser from reloading the page
    if (!heading || !content) {
      alert('Please fill out both fields.');
      return;
    }
    // In a real app, you would dispatch an action or send this data to an API
    console.log('New Task Submitted:', { heading, content });
    // Clear the form fields after submission
    setHeading('');
    setContent('');
  };

  // We only want to show the last 5 tasks
  const recentTasks = existingTasks.slice(0, 5);

  return (
    // This is the main layout container. 
    // 'h-screen' and 'flex-col' make it fill the screen height and stack children vertically.
    <div className="flex flex-col h-screen bg-zinc-950 text-white overflow-hidden">
      
      {/* ===== FORM SECTION ===== */}
      {/* 'flex-shrink-0' prevents this section from shrinking */}
      <div className="flex-shrink-0 pt-12 pb-8 px-4 sm:px-8 md:px-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white text-center mb-8">
            Create a New Task
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="heading" className="block text-sm font-medium text-zinc-300 mb-2">
                Task Heading
              </label>
              <input
                type="text"
                id="heading"
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-md py-2 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-zinc-300 mb-2">
                Task Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="4"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-md py-2 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-600 font-bold py-3 px-4 rounded-md transition-colors duration-300"
            >
              Add Task
            </button>
          </form>
        </div>
      </div>

      {/* ===== RECENT LIST SECTION ===== */}
      {/* 'flex-grow' makes this section take up all remaining vertical space. */}
      {/* 'overflow-y-auto' makes ONLY this section scrollable if content overflows. */}
      <div className="flex-grow pt-4 pb-8 px-4 sm:px-8 md:px-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8 border-t border-zinc-700 pt-8">
            Last 5 Tasks
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {recentTasks.map(task => (
              <TaskCard 
                key={task.id} 
                heading={task.heading} 
                content={task.content} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTask;