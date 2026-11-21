# MINDPACE — Your Space. Your Focus. Your Progress.

A responsive, multi-page study management application built with React and Tailwind CSS. MINDPACE helps students organize academic tasks, monitor their progress, manage study preferences, and maintain focused study sessions in one place.

---

## 1. Project Overview

**MINDPACE** is a frontend study management application developed as part of the Week 8 StudyFlow React assignment.

The application provides students with a simple and organized environment to manage their daily academic activities. It combines task management, progress tracking, a focus timer, and personalized settings in a responsive interface.

The project demonstrates core React concepts, including reusable components, props, children, state management, React Router, custom Hooks, controlled forms, effects, references, and browser local storage.

## 2. Project Objectives

The main objectives of MINDPACE are to:

- Help students organize and manage study activities.
- Track completed and pending tasks.
- Provide a focused study environment through a timer.
- Allow users to personalize their study preferences.
- Demonstrate reusable React components and custom Hooks.
- Practice state management and immutable data updates.
- Persist application data using localStorage.
- Build a responsive multi-page React application.

## 3. Main Features

### Dashboard
- Displays the total number of tasks.
- Shows completed and pending task statistics.
- Calculates overall study progress.
- Displays recently added study activities.

### Task Management
- Add new study tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Search tasks by title or description.
- Filter tasks by completion status.
- Sort tasks by newest, oldest, or priority.
- Validate task forms before submission.
- Display notifications after important task actions.

### Focus Timer
- Provides a 25-minute study session.
- Start, pause, and reset timer controls.
- Displays the remaining time.
- Shows a progress indicator.
- Uses an interval with proper cleanup through `useEffect`.

### Settings
- Customize the display name.
- Set a daily study goal.
- Enable or disable the notification preference.
- Save a dark-mode preference.
- Reset preferences to their default values.

### Additional Features
- Responsive sidebar navigation.
- Mobile navigation menu.
- Client-side page navigation with React Router.
- Persistent tasks and settings using localStorage.
- Reusable interface components.
- Empty-state messages when no tasks match the current search or filter.
- Toast notifications for task actions.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface with reusable components |
| JavaScript (ES6+) | Application logic and data handling |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive styling and layout |
| React Router DOM | Navigation between application pages |
| Heroicons | Interface icons |
| React Hot Toast | User feedback and notifications |
| React Hooks | State, effects, references, and reusable logic |
| localStorage | Persistent storage in the browser |
| ESLint | Code quality and error checking |
| Git and GitHub | Version control and project hosting |

## 5. Project Structure

The project follows a component-based React folder structure that separates pages, reusable components, custom Hooks, and application data.

```text
mind-pace/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── AddTaskForm.jsx
│   │   ├── ProgressCard.jsx
│   │   ├── SectionCard.jsx
│   │   ├── Sidebar.jsx
│   │   └── TaskCard.jsx
│   │
│   ├── data/
│   │   └── initialTasks.js
│   │
│   ├── hooks/
│   │   ├── useFocusTimer.js
│   │   ├── useLocalStorage.js
│   │   ├── useSettings.js
│   │   └── useTasks.js
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Focus.jsx
│   │   ├── Settings.jsx
│   │   └── Tasks.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
├── .gitignore
└── README.md
```

## 6. Explanation of Project Files

### A. Components Folder

The `components` folder contains reusable UI elements shared across different pages.

| File | Role and Responsibility |
|---|---|
| `AddTaskForm.jsx` | Provides a controlled form for adding new study tasks. Handles input changes, validation, submission, and input focus using `useRef`. |
| `ProgressCard.jsx` | Displays a reusable dashboard statistics card. Receives its title, value, description, and icon through props. |
| `SectionCard.jsx` | Provides a reusable settings section layout. Uses props and the `children` prop to display different settings content. |
| `Sidebar.jsx` | Provides navigation links to Dashboard, Tasks, Focus, and Settings. Includes responsive mobile navigation. |
| `TaskCard.jsx` | Displays individual task information and provides controls for editing, deleting, and changing completion status. |

### B. Data Folder

| File | Role and Responsibility |
|---|---|
| `initialTasks.js` | Contains the initial sample task data used when the application has no previously saved tasks. |

### C. Hooks Folder

The `hooks` folder contains custom React Hooks that separate reusable application logic from the user interface.

| File | Role and Responsibility |
|---|---|
| `useFocusTimer.js` | Manages the focus timer, including remaining time, running state, start, pause, reset, and interval cleanup. |
| `useLocalStorage.js` | Reads saved values from browser localStorage and automatically saves updated values using `useEffect`. |
| `useSettings.js` | Manages user preferences, including display name, study goal, notifications, and dark-mode preference. |
| `useTasks.js` | Manages task operations such as adding, updating, deleting, and completing tasks. Uses immutable state updates and persistent storage. |

### D. Pages Folder

The `pages` folder contains the main application pages displayed through React Router.

| File | Role and Responsibility |
|---|---|
| `Dashboard.jsx` | Presents an overview of study activities, task statistics, progress, and recent tasks. |
| `Tasks.jsx` | Provides the main task management interface, including adding, searching, filtering, sorting, editing, and deleting tasks. |
| `Focus.jsx` | Displays the study timer and its controls. Uses the custom `useFocusTimer` Hook. |
| `Settings.jsx` | Allows users to manage their personal study preferences using the custom `useSettings` Hook. |

### E. Main Application Files

| File | Role and Responsibility |
|---|---|
| `App.jsx` | Main application component. Configures React Router, displays the sidebar, connects task data to the pages, and provides the toast notification container. |
| `main.jsx` | React entry point. Imports the global stylesheet and renders the root `App` component into the HTML document. |
| `index.css` | Contains Tailwind CSS imports and global styling, including the default font, background, text color, and box-sizing rule. |
| `index.html` | Main HTML document served by Vite. Provides the root element where React mounts the application. |

### F. Configuration and Supporting Files

| File | Role and Responsibility |
|---|---|
| `package.json` | Defines project information, dependencies, and scripts such as `dev`, `build`, and `lint`. |
| `package-lock.json` | Records the exact dependency versions installed for consistent installations. |
| `vite.config.js` | Configures Vite and integrates the Tailwind CSS Vite plugin. |
| `eslint.config.js` | Defines the ESLint rules used to check JavaScript and React code quality. |
| `.gitignore` | Specifies files and folders that Git should not track. |
| `README.md` | Documents the project, features, technologies, structure, and setup instructions. |

## 7. Understanding the Main Entry Files

These three files work together to start and display the React application.

### 7.1 `index.html` — HTML Entry Point

This is the main HTML document provided by Vite.

Its responsibilities are:

- Providing the basic HTML structure.
- Defining the page title and metadata.
- Providing the root DOM element.
- Loading the React entry point through the Vite module script.

The important part is the root element:

```html
<div id="root"></div>
```

React uses this element as the mounting point for the application.

### 7.2 `src/main.jsx` — React Entry Point

This file connects the HTML document to the React application.

Its responsibilities are:

- Importing React's `createRoot` function.
- Importing the global CSS stylesheet.
- Importing the main `App` component.
- Rendering the application inside the HTML root element.

Example:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**In simple terms:** `main.jsx` tells React where the application should appear in the HTML document.

### 7.3 `src/App.jsx` — Main Application Component

`App.jsx` is the central component that organizes the main application structure.

Its responsibilities include:

- Setting up `BrowserRouter` for client-side navigation.
- Displaying the responsive sidebar.
- Connecting the task-management Hook to the relevant pages.
- Defining routes for Dashboard, Tasks, Focus, and Settings.
- Displaying the global toast notification container.

The application uses these routes:

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/tasks` | Tasks |
| `/focus` | Focus |
| `/settings` | Settings |

**In simple terms:** `App.jsx` brings the main application pieces together and decides which page is displayed when a user navigates.

### How the Three Files Work Together

```text
index.html
    |
    | Provides the root HTML element
    v
main.jsx
    |
    | Mounts the React application
    v
App.jsx
    |
    | Organizes navigation and shared layout
    v
Application Pages
    |
    ├── Dashboard
    ├── Tasks
    ├── Focus
    └── Settings
```

## 8. React Concepts Demonstrated

MINDPACE demonstrates the following React concepts:

| React Concept | How It Is Used |
|---|---|
| Functional Components | Pages and reusable UI elements are built using function components. |
| JSX | Defines the structure of the application interface. |
| Props | Passes data and functions between parent and child components. |
| Children Props | Allows `SectionCard` to display different content inside a reusable layout. |
| `useState` | Manages tasks, form inputs, timer state, navigation state, and settings. |
| `useEffect` | Handles localStorage synchronization and timer interval lifecycle. |
| `useRef` | Focuses the task title input after form submission or validation errors. |
| Custom Hooks | Separates task, timer, settings, and storage logic into reusable functions. |
| React Router | Enables navigation between multiple pages without full-page reloads. |
| Immutable Updates | Updates task arrays and settings objects without directly mutating existing state. |
| `useMemo` | Memoizes filtered and sorted task results based on their dependencies. |
| Conditional Rendering | Displays different interfaces depending on task availability, completion, and timer state. |
| List Rendering | Uses `.map()` to display task cards and navigation links. |
| Controlled Components | Keeps form values synchronized with React state. |
| Cleanup Functions | Clears the focus timer interval when its effect is cleaned up. |

## 9. Data Persistence

MINDPACE uses the browser's `localStorage` to preserve application information between page refreshes.

Two main storage keys are used:

| Storage Key | Stored Information |
|---|---|
| `mindpace-tasks` | The user's study task list. |
| `mindpace-settings` | The user's application preferences. |

The custom `useLocalStorage` Hook handles reading and saving data.

This means users can refresh the browser and still access their previously saved tasks and settings on the same browser.

**Note:** Data is stored locally in the browser. It is not synchronized across different devices or browsers.

## 10. Installation and Setup

Follow these steps to run MINDPACE locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/rithairagena13-spec/mindpace-studyflow.git
```

### Step 2: Navigate into the Project

```bash
cd mindpace-studyflow
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 11. Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to check code quality. |

## 12. Project Limitations

MINDPACE is a frontend-only application developed for learning and demonstration purposes.

- It does not use a backend server.
- It does not use an external database.
- It does not use external APIs.
- Tasks and settings are stored in browser localStorage.
- Data is not synchronized between devices.
- The dark-mode setting is saved as a preference, but a complete dark theme has not been implemented.
- The notification preference is saved, but it does not yet control browser notification permissions or delivery.

## 13. Future Improvements

Possible improvements include:

- Implementing a complete dark-mode interface.
- Connecting notification preferences to actual notification behavior.
- Adding weekly and monthly study analytics.
- Adding customizable focus-session durations and break sessions.
- Adding task categories and calendar views.
- Introducing cloud-based data synchronization and user accounts.

## 14. Learning Outcomes

Through this project, I practiced building a multi-page React application and applying important frontend development concepts.

The project strengthened my understanding of component reusability, props, state management, React Hooks, controlled forms, routing, local storage, responsive design, and version control.

It also helped me understand how to organize a React application into maintainable files and folders.

## 15. Author

**Developed by:** Ritha IRAGENA

**Project:** MINDPACE — StudyFlow

**GitHub:** [rithairagena13-spec](https://github.com/rithairagena13-spec)

**Repository:** [mindpace-studyflow](https://github.com/rithairagena13-spec/mindpace-studyflow)

---

## 16. Conclusion

MINDPACE brings essential study-management tools into one organized and responsive application. It demonstrates how React components, Hooks, routing, and browser storage can work together to create a practical frontend application.

**MINDPACE — Your Space. Your Focus. Your Progress.**