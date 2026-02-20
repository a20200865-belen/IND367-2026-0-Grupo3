import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Splash, Login } from './pages/Auth';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Home } from './pages/Home';
import { Projects, NewProject } from './pages/Projects';
import { NewBudget } from './pages/NewBudget';
import { Progress, TaskDetails } from './pages/Progress';
import { Report } from './pages/Report';
import { Account, EditProfile } from './pages/Account';
import { ProjectDetails } from './pages/ProjectDetails';
import { EditProject } from './pages/EditProject';
import { BudgetDetails } from './pages/BudgetDetails';
import { EditBudget } from './pages/EditBudget';
import { EditTasks } from './pages/EditTasks';
import { UploadImage } from './pages/UploadImage';
import { Clients } from './pages/Clients';
import { ClientProjects } from './pages/ClientProjects';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/projects/:id/edit" element={<EditProject />} />
        <Route path="/projects/:id/budget" element={<BudgetDetails />} />
        <Route path="/projects/:id/budget/edit" element={<EditBudget />} />
        <Route path="/projects/new" element={<NewProject />} />
        <Route path="/projects/budget" element={<NewBudget />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/progress/tasks" element={<TaskDetails />} />
        <Route path="/progress/tasks/edit" element={<EditTasks />} />
        <Route path="/report" element={<Report />} />
        <Route path="/report/upload" element={<UploadImage />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/edit" element={<EditProfile />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id/projects" element={<ClientProjects />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
