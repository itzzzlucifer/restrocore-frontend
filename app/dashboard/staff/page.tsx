'use client';

import React, { useState } from 'react';
import { Users, Plus, X, Edit, Trash2 } from 'lucide-react';

// --- TYPE DEFINITIONS ---
type StaffRole = 'Manager' | 'Cashier' | 'Chef' | 'Waiter' | 'Cleaner';

type StaffMember = {
  id: number;
  name: string;
  role: StaffRole;
  phone: string;
  joinDate: string;
};

// Props type for the StaffModal component
type StaffModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (staffMember: StaffMember) => void;
  staffMember: StaffMember | null;
};

// --- MOCK DATA ---
// This would be fetched from your backend in a real application.
const initialStaff: StaffMember[] = [
  { id: 1, name: 'Ram Bahadur Thapa', role: 'Manager', phone: '9847012345', joinDate: '2023-01-15' },
  { id: 2, name: 'Sita Kumari Rai', role: 'Cashier', phone: '9865123456', joinDate: '2023-03-22' },
  { id: 3, name: 'Hari Prasad Sharma', role: 'Chef', phone: '9812345678', joinDate: '2022-11-01' },
  { id: 4, name: 'Gita Devi Gurung', role: 'Waiter', phone: '9809876543', joinDate: '2023-05-10' },
  { id: 5, name: 'Bishal Tamang', role: 'Waiter', phone: '9845678901', joinDate: '2023-05-10' },
  { id: 6, name: 'Manish Shrestha', role: 'Cleaner', phone: '9823456789', joinDate: '2023-02-01' },
];


// --- ADD/EDIT STAFF MODAL COMPONENT (Now fully typed) ---
const StaffModal = ({ isOpen, onClose, onSave, staffMember }: StaffModalProps) => {
  if (!isOpen) return null;

  // In a real app, form state would be managed more robustly (e.g., with react-hook-form)
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newStaff: StaffMember = {
      id: staffMember?.id || Date.now(),
      name: formData.get('name') as string,
      role: formData.get('role') as StaffRole,
      phone: formData.get('phone') as string,
      joinDate: staffMember?.joinDate || new Date().toISOString().split('T')[0],
    };
    onSave(newStaff);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">{staffMember ? 'Edit Staff' : 'Add New Staff'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
              <input type="text" name="name" id="name" defaultValue={staffMember?.name} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none" required />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-1">Role</label>
              <select name="role" id="role" defaultValue={staffMember?.role || 'Waiter'} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none">
                <option>Manager</option>
                <option>Cashier</option>
                <option>Chef</option>
                <option>Waiter</option>
                <option>Cleaner</option>
              </select>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1">Phone Number</label>
              <input type="tel" name="phone" id="phone" defaultValue={staffMember?.phone} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none" required />
            </div>
          </div>
          <div className="mt-8 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-slate-600 text-white hover:bg-slate-500 transition">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-500 font-semibold transition">Save Staff</button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- MAIN STAFF PAGE COMPONENT ---
export default function StaffPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaff);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  const handleOpenModal = (staffMember: StaffMember | null = null) => {
    setEditingStaff(staffMember);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStaff(null);
  };

  const handleSaveStaff = (staffMember: StaffMember) => {
    if (editingStaff) {
      // Edit existing staff
      setStaffList(staffList.map(s => s.id === staffMember.id ? staffMember : s));
    } else {
      // Add new staff
      setStaffList([...staffList, staffMember]);
    }
    handleCloseModal(); // Close modal after saving
  };
  
  const handleDeleteStaff = (staffId: number) => {
    // In a real app, you'd show a confirmation dialog first.
    setStaffList(staffList.filter(s => s.id !== staffId));
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Staff Management</h1>
        <button onClick={() => handleOpenModal()} className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-500 font-semibold transition shadow-md">
          <Plus size={20} />
          Add New Staff
        </button>
      </div>

      {/* Staff Table */}
      <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-300">Name</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Role</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Phone Number</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Join Date</th>
                <th className="p-4 text-sm font-semibold text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {staffList.map((staff) => (
                <tr key={staff.id} className="hover:bg-slate-700/50 transition">
                  <td className="p-4 text-white font-medium">{staff.name}</td>
                  <td className="p-4 text-slate-300">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-cyan-900 text-cyan-300">{staff.role}</span>
                  </td>
                  <td className="p-4 text-slate-300">{staff.phone}</td>
                  <td className="p-4 text-slate-300">{staff.joinDate}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-4">
                       <button onClick={() => handleOpenModal(staff)} className="text-slate-400 hover:text-blue-400"><Edit size={18} /></button>
                       <button onClick={() => handleDeleteStaff(staff.id)} className="text-slate-400 hover:text-red-400"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Modal for adding/editing staff */}
      <StaffModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveStaff}
        staffMember={editingStaff}
      />
    </div>
  );
}

