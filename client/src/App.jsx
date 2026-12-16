import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { lazy, Suspense } from 'react';
import { AuthProvider, Protected } from './Auth.jsx';
import './App.css';

const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Records = lazy(() => import('./pages/Records.jsx'));
const RecordForm = lazy(() => import('./pages/RecordForm.jsx'));
const Account = lazy(() => import('./pages/Account.jsx'));

export default function App() {
 return <AuthProvider><Layout><Suspense fallback={<p role="status">Loading page…</p>}><Routes>
 <Route path="/" element={<Home />} />
 <Route path="/about" element={<About />} />
 <Route path="/services" element={<Services />} />
 <Route path="/projects" element={<Records resource="projects" />} />
 <Route path="/education" element={<Records resource="qualifications" />} />
 <Route path="/contact" element={<Records resource="contacts" />} />
 <Route path="/signin" element={<Account key="signin" />} />
 <Route path="/signup" element={<Account key="signup" signup />} />
 <Route path="/admin/:resource/:id" element={<Protected admin><RecordForm /></Protected>} />
 <Route path="*" element={<p>Page not found.</p>} />
 </Routes></Suspense></Layout></AuthProvider>;
}
