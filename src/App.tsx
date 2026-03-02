import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import type { Patient } from './types';

//ADD PATIENT MODAL (New Form Component)
const AddPatientModal = ({ isOpen, onClose, onSubmit }: { isOpen: boolean; onClose: () => void; onSubmit: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    diagnosis: '',
    status: 'Stable'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      age: Number(formData.age)
    });    
    setFormData({ name: '', age: '', gender: 'Male', diagnosis: '', status: 'Stable' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Register New Patient</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input 
              required
              type="text" 
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Age</label>
              <input 
                required
                type="number" 
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select 
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Diagnosis</label>
            <input 
              required
              type="text" 
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              value={formData.diagnosis}
              onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select 
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="Stable">Stable</option>
              <option value="Critical">Critical</option>
              <option value="Recovered">Recovered</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Save Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

//PATIENT DETAIL MODAL (View Details)
const PatientModal = ({ patient, onClose }: { patient: Patient; onClose: () => void }) => {
  if (!patient) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <h3 className="text-xl font-bold">Patient Details</h3>
          <button onClick={onClose} className="text-white/80 hover:text-white text-2xl font-bold">&times;</button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Full Name</p>
              <p className="font-semibold text-gray-800">{patient.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Age / Gender</p>
              <p className="font-semibold text-gray-800">{patient.age} / {patient.gender}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Current Status</p>
              <span className={`inline-block px-2 py-1 rounded text-xs font-bold mt-1 ${
                patient.status === 'Critical' ? 'bg-red-100 text-red-700' : 
                patient.status === 'Stable' ? 'bg-blue-100 text-blue-700' : 
                'bg-green-100 text-green-700'
              }`}>
                {patient.status}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Last Visit</p>
              <p className="font-semibold text-gray-800">{patient.lastVisit}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 uppercase font-bold mb-1">Diagnosis Notes</p>
            <p className="text-gray-600 italic">"{patient.diagnosis}"</p>
          </div>
        </div>
        <div className="bg-gray-50 p-4 flex justify-end">
          <button onClick={onClose} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-bold hover:bg-gray-300 transition">Close</button>
        </div>
      </div>
    </div>
  );
};

//DASHBOARD COMPONENT
const Dashboard = ({ patients }: { patients: Patient[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
      <p className="text-sm text-gray-500 font-bold uppercase">Total Patients</p>
      <p className="text-3xl font-semibold">{patients.length}</p>
    </div>
    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
      <p className="text-sm text-gray-500 font-bold uppercase">Critical Cases</p>
      <p className="text-3xl font-semibold">{patients.filter(p => p.status === 'Critical').length}</p>
    </div>
    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
      <p className="text-sm text-gray-500 font-bold uppercase">System Status</p>
      <p className="text-3xl font-semibold text-green-600">Active</p>
    </div>
  </div>
);

//PATIENT TABLE COMPONENT
interface PatientTableProps {
  patients: Patient[]; 
  onAddClick: () => void;
  onViewClick: (patient: Patient) => void;
}

const PatientTable = ({ patients, onAddClick, onViewClick }: PatientTableProps) => (
  <div className="bg-white rounded-xl shadow-sm overflow-hidden">
    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
      <h2 className="text-xl font-bold text-gray-800">Patient Directory</h2>
      <button onClick={onAddClick} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">+ Register New Patient</button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Diagnosis</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {patients.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">{p.name}</td>
              <td className="px-6 py-4">{p.diagnosis}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  p.status === 'Critical' ? 'bg-red-100 text-red-700' : 
                  p.status === 'Stable' ? 'bg-blue-100 text-blue-700' : 
                  'bg-green-100 text-green-700'
                }`}>
                  {p.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <button onClick={() => onViewClick(p)} className="text-blue-600 cursor-pointer hover:underline font-semibold">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

//MAIN APP COMPONENT
const App: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([
    { id: '1', name: 'Varsha Maiganam', age: 28, gender: 'Female', diagnosis: 'Hypertension', status: 'Stable', lastVisit: '2026-01-10' },
    { id: '2', name: 'Krishnamoorthi Nataraj', age: 30, gender: 'Male', diagnosis: 'Type 2 Diabetes', status: 'Critical', lastVisit: '2026-02-14' },
    { id: '3', name: 'Vinoth Sasikumar', age: 30, gender: 'Male', diagnosis: 'Recovering from Surgery', status: 'Recovered', lastVisit: '2025-12-28' },
    { id: '4', name: 'Nithya Lakshmanan', age: 34, gender: 'Female', diagnosis: 'Recovering from Surgery', status: 'Stable', lastVisit: '2026-02-20' },
  ]);

  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); // State for opening the form

  const handleRegisterPatient = (patientData: any) => {
    const newPatient: Patient = {
      id: Date.now().toString(),
      ...patientData,
      lastVisit: new Date().toISOString().split('T')[0]
    };
    setPatients([...patients, newPatient]);
    setIsAddModalOpen(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 relative">
        <nav className="bg-blue-600 p-4 text-white shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">HealthPulse Admin</Link>
            <div className="space-x-6">
              <Link to="/" className="hover:text-blue-200 font-medium">Dashboard</Link>
              <Link to="/patients" className="hover:text-blue-200 font-medium">Patients List</Link>
            </div>
          </div>
        </nav>

        <main className="container mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<Dashboard patients={patients} />} />
            <Route 
              path="/patients" 
              element={
                <PatientTable 
                  patients={patients} 
                  onAddClick={() => setIsAddModalOpen(true)}
                  onViewClick={(p) => setSelectedPatient(p)} 
                />
              } 
            />
          </Routes>
        </main>

        {selectedPatient && (
          <PatientModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
        )}
        
        <AddPatientModal 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)} 
          onSubmit={handleRegisterPatient} 
        />
      </div>
    </Router>
  );
};

export default App;