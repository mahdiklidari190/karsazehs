import { User, Job, Application, UserRole } from '../types';
import { MOCK_JOBS } from '../constants';

const KEYS = {
  USERS: 'karsaz_users',
  JOBS: 'karsaz_jobs',
  APPLICATIONS: 'karsaz_applications',
  CURRENT_USER: 'karsaz_current_user'
};

// Initialize DB with mock data if empty
export const initDB = () => {
  if (!localStorage.getItem(KEYS.JOBS)) {
    localStorage.setItem(KEYS.JOBS, JSON.stringify(MOCK_JOBS));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.APPLICATIONS)) {
    localStorage.setItem(KEYS.APPLICATIONS, JSON.stringify([]));
  }
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(KEYS.CURRENT_USER);
  return userStr ? JSON.parse(userStr) : null;
};

export const loginUser = (email: string): User | null => {
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const user = users.find(u => u.email === email);
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  }
  return null;
};

export const registerUser = (user: User): User => {
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  // Check if exists
  if (users.find(u => u.email === user.email)) {
    throw new Error("این ایمیل قبلا ثبت شده است.");
  }
  const newUser = { ...user, id: `user_${Date.now()}` };
  users.push(newUser);
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(newUser));
  return newUser;
};

export const logout = () => {
  localStorage.removeItem(KEYS.CURRENT_USER);
};

export const updateUser = (updatedUser: User) => {
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(updatedUser));
  }
};

export const getJobs = (): Job[] => {
  return JSON.parse(localStorage.getItem(KEYS.JOBS) || '[]');
};

export const createJob = (job: Omit<Job, 'id'>) => {
  const jobs: Job[] = getJobs();
  const newJob = { ...job, id: `job_${Date.now()}` };
  jobs.push(newJob);
  localStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
  return newJob;
};

export const getApplications = (): Application[] => {
  return JSON.parse(localStorage.getItem(KEYS.APPLICATIONS) || '[]');
};

export const createApplication = (application: Application) => {
  const apps = getApplications();
  apps.push(application);
  localStorage.setItem(KEYS.APPLICATIONS, JSON.stringify(apps));
};

export const getApplicationsForJob = (jobId: string): Application[] => {
  const apps = getApplications();
  return apps.filter(a => a.jobId === jobId);
};

export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
};

export const getCandidateById = (id: string): User | undefined => {
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  return users.find(u => u.id === id);
};