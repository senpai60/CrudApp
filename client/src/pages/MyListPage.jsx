// src/pages/MyListPage.jsx

import React from 'react';
import TaskCard from '../components/TaskCard';

// Dummy data to display in the cards. Replace this with your actual data.
const dummyTasks = [
  {
    id: 1,
    heading: 'Setup Project Environment',
    content: 'Initialize the React project using Vite, install Tailwind CSS, and configure all the necessary dependencies like React Router. Ensure the file structure is clean and organized for scalability.'
  },
  {
    id: 2,
    heading: 'Design Authentication Flow',
    content: 'Plan the user authentication pages, including login, signup, and password reset. Create the UI components and manage state for user input and validation. This is a critical step for security.'
  },
  {
    id: 3,
    heading: 'Build the API Service Layer',
    content: 'Create a dedicated service file to handle all API requests using Axios or Fetch. This centralizes the logic for GET, POST, PUT, and DELETE requests, making the code easier to maintain and debug.'
  },
  {
    id: 4,
    heading: 'Develop Dashboard UI',
    content: 'The main dashboard needs to be intuitive and responsive. It will display key information and provide navigation to other parts of the application. Focus on a clean and user-friendly layout.'
  },
  {
    id: 5,
    heading: 'Implement State Management',
    content: 'Choose a state management solution like Redux Toolkit or Zustand to handle global application state, such as user authentication status and fetched data. This avoids prop drilling and simplifies state logic.'
  }
];

function MyListPage() {
  return (
    // Main page container with dark theme and padding
    <div className="w-full min-h-screen bg-zinc-950 pt-24 px-4 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold text-white text-center mb-12">
          My Task List
        </h1>
        
        {/* Flex container that wraps the cards and adds a gap between them */}
        <div className="flex flex-wrap justify-center gap-8">
          {dummyTasks.map(task => (
            <TaskCard 
              key={task.id} 
              heading={task.heading} 
              content={task.content} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyListPage;