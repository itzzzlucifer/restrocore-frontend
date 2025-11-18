"use client";

import { useState, useEffect, useCallback } from "react";
import { User, Users, Utensils, Zap, Loader2, LogOut, Trash2, Edit, CheckCircle, XCircle, Plus, ChevronDown, Save } from "lucide-react";

// --- INTERFACES ---

interface StaffUser {
    _id: string;
    username: string;
    email: string;
    role: 'admin' | 'manager' | 'employee';
    createdAt: string;
}

interface MenuItem {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    isAvailable: boolean;
}

interface UserModalProps {
    newUserForm: { username: string; email: string; password: string; role: 'employee' | 'manager' | 'admin' };
    setNewUserForm: React.Dispatch<React.SetStateAction<UserModalProps['newUserForm']>>;
    handleCreateUser: (e: React.FormEvent) => void;
    onClose: () => void;
}

interface MenuModalProps {
    newMenuForm: { name: string; description: string; price: number; category: string; isAvailable: boolean };
    setNewMenuForm: React.Dispatch<React.SetStateAction<MenuModalProps['newMenuForm']>>;
    handleCreateMenuItem: (e: React.FormEvent) => void;
    editingMenuItem: MenuItem | null;
    setEditingMenuItem: React.Dispatch<React.SetStateAction<MenuItem | null>>;
    handleUpdateMenuItem: (e: React.FormEvent) => void;
    onClose: () => void;
}

// --- MOCK DATA ---
const initialMockUsers: StaffUser[] = [
    { _id: 'u1', username: 'admin', email: 'admin@restro.com', role: 'admin', createdAt: new Date(Date.now() - 50000000).toISOString() },
    { _id: 'u2', username: 'jane_manager', email: 'jane@restro.com', role: 'manager', createdAt: new Date(Date.now() - 40000000).toISOString() },
    { _id: 'u3', username: 'tom_waiter', email: 'tom@restro.com', role: 'employee', createdAt: new Date(Date.now() - 30000000).toISOString() },
    { _id: 'u4', username: 'sara_chef', email: 'sara@restro.com', role: 'employee', createdAt: new Date(Date.now() - 20000000).toISOString() },
];

const initialMockMenuItems: MenuItem[] = [
    { _id: 'm1', name: 'Classic Burger', description: 'Beef patty, lettuce, tomato, cheese', price: 12.99, category: 'Main Course', isAvailable: true },
    { _id: 'm2', name: 'Caesar Salad', description: 'Romaine, croutons, parmesan, Caesar dressing', price: 9.50, category: 'Appetizer', isAvailable: true },
    { _id: 'm3', name: 'Chocolate Lava Cake', description: 'Molten chocolate center with ice cream', price: 7.00, category: 'Dessert', isAvailable: false },
    { _id: 'm4', name: 'Spicy Chili Tacos', description: 'Three corn tortillas with spicy ground beef', price: 14.50, category: 'Main Course', isAvailable: true },
];

const simulatedUser: StaffUser = initialMockUsers[0];

// --- MODAL COMPONENTS ---

const NewUserModal: React.FC<UserModalProps> = ({ newUserForm, setNewUserForm, handleCreateUser, onClose }) => {
    const handleInputChange = (field: keyof typeof newUserForm, value: string) => {
        setNewUserForm(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-slate-900 p-8 rounded-xl w-full max-w-md shadow-2xl border border-cyan-500/30">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">Create New Employee</h3>
                <form onSubmit={handleCreateUser} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={newUserForm.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500"
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={newUserForm.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Temporary Password"
                        value={newUserForm.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500"
                        minLength={8}
                        required
                    />
                    <div className="relative">
                        <select
                            value={newUserForm.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white appearance-none focus:ring-cyan-500 focus:border-cyan-500 pr-10"
                            required
                        >
                            <option value="employee">Employee (Waiter/Chef)</option>
                            <option value="manager">Manager</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="py-2 px-4 bg-slate-700 text-white rounded hover:bg-slate-600 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="py-2 px-4 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition flex items-center gap-2 font-semibold"
                        >
                            <Plus size={18} /> Create Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const NewMenuModal: React.FC<MenuModalProps> = ({ newMenuForm, setNewMenuForm, handleCreateMenuItem, editingMenuItem, setEditingMenuItem, handleUpdateMenuItem, onClose }) => {
    const isEditing = !!editingMenuItem;
    const currentForm = isEditing ? editingMenuItem : newMenuForm;
    
    const handleInputChange = (field: keyof typeof newMenuForm, value: string | number | boolean) => {
        if (isEditing) {
            setEditingMenuItem(prev => prev ? { ...prev, [field]: value } as MenuItem : null);
        } else {
            setNewMenuForm(prev => ({ ...prev, [field]: value } as typeof prev));
        }
    };

    const handleSubmit = isEditing ? handleUpdateMenuItem : handleCreateMenuItem;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-slate-900 p-8 rounded-xl w-full max-w-md shadow-2xl border border-cyan-500/30">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">{isEditing ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Item Name"
                        value={currentForm.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500"
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={currentForm.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500 resize-none h-24"
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="number"
                            placeholder="Price (e.g., 12.99)"
                            value={currentForm.price === 0 && !isEditing ? '' : currentForm.price}
                            onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                            className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500"
                            step="0.01"
                            min="0"
                            required
                        />
                        <div className="relative">
                            <select
                                value={currentForm.category}
                                onChange={(e) => handleInputChange('category', e.target.value)}
                                className="w-full p-3 rounded bg-slate-800 border border-slate-700 text-white appearance-none focus:ring-cyan-500 focus:border-cyan-500 pr-10"
                                required
                            >
                                <option value="" disabled>Select Category</option>
                                <option value="Appetizer">Appetizer</option>
                                <option value="Main Course">Main Course</option>
                                <option value="Dessert">Dessert</option>
                                <option value="Beverage">Beverage</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="py-2 px-4 bg-slate-700 text-white rounded hover:bg-slate-600 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="py-2 px-4 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition flex items-center gap-2 font-semibold"
                        >
                            <Save size={18} /> {isEditing ? 'Save Changes' : 'Add Item'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- VIEW COMPONENTS (moved outside to prevent re-creation) ---

const UserManagementView: React.FC<{
    users: StaffUser[];
    showNewUserModal: boolean;
    setShowNewUserModal: React.Dispatch<React.SetStateAction<boolean>>;
    newUserForm: { username: string; email: string; password: string; role: 'employee' | 'manager' | 'admin' };
    setNewUserForm: React.Dispatch<React.SetStateAction<UserModalProps['newUserForm']>>;
    handleCreateUser: (e: React.FormEvent) => void;
    handleChangeUserRole: (id: string, newRole: StaffUser['role']) => void;
    handleDeleteUser: (id: string) => void;
    handleUserModalClose: () => void;
}> = ({ users, showNewUserModal, setShowNewUserModal, newUserForm, setNewUserForm, handleCreateUser, handleChangeUserRole, handleDeleteUser, handleUserModalClose }) => (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl">
        {showNewUserModal && (
            <NewUserModal 
                newUserForm={newUserForm}
                setNewUserForm={setNewUserForm}
                handleCreateUser={handleCreateUser}
                onClose={handleUserModalClose}
            />
        )}
        
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-cyan-400">Staff Accounts ({users.length})</h2>
            <button 
                onClick={() => setShowNewUserModal(true)}
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center gap-2 shadow-md shadow-cyan-500/30"
            >
                <Plus size={20} /> Create New Employee
            </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-700">
            <table className="min-w-full divide-y divide-slate-700">
                <thead className="bg-slate-800">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Username</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-slate-900 divide-y divide-slate-800">
                    {users.map((user) => (
                        <tr key={user._id} className="hover:bg-slate-800 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{user.username}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize ${
                                    user.role === 'admin' ? 'bg-red-800/50 text-red-300' :
                                    user.role === 'manager' ? 'bg-amber-800/50 text-amber-300' :
                                    'bg-cyan-800/50 text-cyan-300'
                                }`}>
                                    {user.role}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                {new Date(user.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex justify-center space-x-2">
                                {user.role !== 'admin' && (
                                    <div className="relative inline-block text-left">
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleChangeUserRole(user._id, e.target.value as StaffUser['role'])}
                                            className="bg-slate-700 text-white text-xs py-1 px-2 rounded-lg cursor-pointer appearance-none pr-6 hover:bg-slate-600 transition"
                                            title="Change Role"
                                        >
                                            <option value="employee">Employee</option>
                                            <option value="manager">Manager</option>
                                        </select>
                                        <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 h-3 w-3 text-slate-400 pointer-events-none" />
                                    </div>
                                )}
                                <button 
                                    onClick={() => handleDeleteUser(user._id)}
                                    disabled={user.role === 'admin'}
                                    className={`p-2 rounded-full transition ${user.role === 'admin' ? 'text-slate-600 cursor-not-allowed' : 'text-red-400 hover:bg-red-900/50'}`}
                                    title="Delete User"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const MenuManagementView: React.FC<{
    menuItems: MenuItem[];
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
    showNewMenuModal: boolean;
    setShowNewMenuModal: React.Dispatch<React.SetStateAction<boolean>>;
    newMenuForm: { name: string; description: string; price: number; category: string; isAvailable: boolean };
    setNewMenuForm: React.Dispatch<React.SetStateAction<MenuModalProps['newMenuForm']>>;
    handleCreateMenuItem: (e: React.FormEvent) => void;
    editingMenuItem: MenuItem | null;
    setEditingMenuItem: React.Dispatch<React.SetStateAction<MenuItem | null>>;
    handleUpdateMenuItem: (e: React.FormEvent) => void;
    handleEditMenuItem: (item: MenuItem) => void;
    handleToggleAvailability: (id: string) => void;
    handleMenuModalClose: () => void;
}> = ({ menuItems, setMenuItems, showNewMenuModal, setShowNewMenuModal, newMenuForm, setNewMenuForm, handleCreateMenuItem, editingMenuItem, setEditingMenuItem, handleUpdateMenuItem, handleEditMenuItem, handleToggleAvailability, handleMenuModalClose }) => (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl">
        {(showNewMenuModal || editingMenuItem) && (
            <NewMenuModal 
                newMenuForm={newMenuForm}
                setNewMenuForm={setNewMenuForm}
                handleCreateMenuItem={handleCreateMenuItem}
                editingMenuItem={editingMenuItem}
                setEditingMenuItem={setEditingMenuItem}
                handleUpdateMenuItem={handleUpdateMenuItem}
                onClose={handleMenuModalClose}
            />
        )}

        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-cyan-400">Menu Items ({menuItems.length})</h2>
            <button 
                onClick={() => setShowNewMenuModal(true)}
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center gap-2 shadow-md shadow-cyan-500/30"
            >
                <Plus size={20} /> Add New Item
            </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-700">
            <table className="min-w-full divide-y divide-slate-700">
                <thead className="bg-slate-800">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Availability</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-slate-900 divide-y divide-slate-800">
                    {menuItems.map((item) => (
                        <tr key={item._id} className="hover:bg-slate-800 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                {item.name}
                                <p className="text-xs text-slate-500 truncate max-w-xs">{item.description}</p>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{item.category}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">${item.price.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize ${
                                    item.isAvailable ? 'bg-green-800/50 text-green-300' : 'bg-red-800/50 text-red-300'
                                }`}>
                                    {item.isAvailable ? 'Available' : 'Unavailable'}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex justify-center space-x-2">
                                <button 
                                    onClick={() => handleEditMenuItem(item)}
                                    className="p-2 rounded-full text-cyan-400 hover:bg-cyan-900/50 transition"
                                    title="Edit Item"
                                >
                                    <Edit size={16} />
                                </button>
                                <button 
                                    onClick={() => handleToggleAvailability(item._id)}
                                    className={`p-2 rounded-full transition ${item.isAvailable ? 'text-red-400 hover:bg-red-900/50' : 'text-green-400 hover:bg-green-900/50'}`}
                                    title={item.isAvailable ? "Mark Unavailable" : "Mark Available"}
                                >
                                    {item.isAvailable ? <XCircle size={16} /> : <CheckCircle size={16} />}
                                </button>
                                <button 
                                    onClick={() => setMenuItems(prev => prev.filter(m => m._id !== item._id))}
                                    className="p-2 rounded-full text-slate-400 hover:bg-red-900/50 hover:text-red-400 transition"
                                    title="Delete Permanently (Simulated)"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="mt-8 text-sm text-slate-400 border-t border-slate-700 pt-4">
            <p>💡 **Real-time Updates:** In a full application, actions like toggling availability would update the database instantly, and the change would appear immediately on employee POS screens.</p>
        </div>
    </div>
);

// --- ADMIN DASHBOARD COMPONENT ---

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalUsers: 0, totalOrders: 0, totalMenuItems: 0 });
    const [loading, setLoading] = useState(true);
    const [currentView, setCurrentView] = useState<'users' | 'menu' | 'dashboard'>('dashboard');

    const [users, setUsers] = useState<StaffUser[]>(initialMockUsers);
    const [showNewUserModal, setShowNewUserModal] = useState(false);
    const [newUserForm, setNewUserForm] = useState({ username: '', email: '', password: '', role: 'employee' as 'employee' | 'manager' | 'admin' });

    const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMockMenuItems);
    const [showNewMenuModal, setShowNewMenuModal] = useState(false);
    const [newMenuForm, setNewMenuForm] = useState({ name: '', description: '', price: 0, category: '', isAvailable: true });
    const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 800)); 
                
                setStats({
                    totalUsers: users.length,
                    totalOrders: 345, 
                    totalMenuItems: menuItems.length
                });
            } catch (error) {
                console.error("Failed to fetch dashboard stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [users, menuItems]); 

    const handleLogout = () => {
        console.log("Logging out user...");
    };

    const handleCreateUser = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        
        const id = `u${Date.now()}`;
        const newUser: StaffUser = {
            _id: id,
            ...newUserForm,
            createdAt: new Date().toISOString(),
            role: newUserForm.role,
        };

        console.log("Simulating API POST to /api/users:", newUser);
        setUsers(prev => [...prev, newUser]);
        
        setNewUserForm({ username: '', email: '', password: '', role: 'employee' });
        setShowNewUserModal(false);
    }, [newUserForm]);

    const handleChangeUserRole = (id: string, newRole: StaffUser['role']) => {
        setUsers(prev => prev.map(u => u._id === id ? { ...u, role: newRole } : u));
    };

    const handleDeleteUser = (id: string) => {
        if (id === simulatedUser._id) {
            console.error("Cannot delete the currently logged-in admin.");
            return;
        }
        setUsers(prev => prev.filter(u => u._id !== id));
    };

    const handleCreateMenuItem = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        
        const id = `m${Date.now()}`;
        const newMenuItem: MenuItem = {
            _id: id,
            ...newMenuForm,
            price: parseFloat(newMenuForm.price.toString()),
        };

        console.log("Simulating API POST to /api/menu-items:", newMenuItem);
        setMenuItems(prev => [...prev, newMenuItem]);

        setNewMenuForm({ name: '', description: '', price: 0, category: '', isAvailable: true });
        setShowNewMenuModal(false);
    }, [newMenuForm]);

    const handleEditMenuItem = (item: MenuItem) => {
        setEditingMenuItem(item);
        setShowNewMenuModal(true);
    };
    
    const handleUpdateMenuItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingMenuItem) return;
        
        setMenuItems(prev => prev.map(m => m._id === editingMenuItem._id ? editingMenuItem : m));
        setEditingMenuItem(null);
        setShowNewMenuModal(false);
    };

    const handleToggleAvailability = (id: string) => {
        setMenuItems(prev => prev.map(m => 
            m._id === id ? { ...m, isAvailable: !m.isAvailable } : m
        ));
    };

    const handleMenuModalClose = () => {
        setShowNewMenuModal(false);
        setEditingMenuItem(null);
        setNewMenuForm({ name: '', description: '', price: 0, category: '', isAvailable: true });
    };

    const handleUserModalClose = () => {
        setShowNewUserModal(false);
        setNewUserForm({ username: '', email: '', password: '', role: 'employee' });
    };

    const DashboardView = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center justify-between transition-transform duration-300 hover:scale-[1.02]">
                <div>
                    <p className="text-sm font-medium text-slate-400">Total Staff Accounts</p>
                    <p className="text-4xl font-extrabold text-white mt-1">
                        {loading ? <Loader2 className="h-8 w-8 animate-spin text-cyan-400" /> : users.length}
                    </p>
                </div>
                <Users className="h-10 w-10 text-cyan-500/50" />
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center justify-between transition-transform duration-300 hover:scale-[1.02]">
                <div>
                    <p className="text-sm font-medium text-slate-400">Total Orders Processed</p>
                    <p className="text-4xl font-extrabold text-white mt-1">
                        {loading ? <Loader2 className="h-8 w-8 animate-spin text-cyan-400" /> : stats.totalOrders}
                    </p>
                </div>
                <Zap className="h-10 w-10 text-cyan-500/50" />
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center justify-between transition-transform duration-300 hover:scale-[1.02]">
                <div>
                    <p className="text-sm font-medium text-slate-400">Active Menu Items</p>
                    <p className="text-4xl font-extrabold text-white mt-1">
                        {loading ? <Loader2 className="h-8 w-8 animate-spin text-cyan-400" /> : menuItems.filter(i => i.isAvailable).length}
                    </p>
                </div>
                <Utensils className="h-10 w-10 text-cyan-500/50" />
            </div>
            
            <div className="md:col-span-3">
                <div className="bg-slate-900 p-8 rounded-xl border border-slate-700">
                    <h3 className="text-2xl font-bold text-white mb-4">Quick Actions</h3>
                    <div className="flex flex-wrap gap-4">
                        <button 
                            onClick={() => setCurrentView('users')}
                            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg shadow-cyan-500/30"
                        >
                            <Users size={20} /> Manage Staff
                        </button>
                        <button 
                            onClick={() => setCurrentView('menu')}
                            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                        >
                            <Utensils size={20} /> Edit Menu
                        </button>
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                        >
                            <LogOut size={20} /> Log Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col font-sans text-white">
            <header className="bg-slate-900 border-b border-slate-800 p-4 shadow-lg flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-extrabold text-white">
                        <span className="text-cyan-400">Restro</span> Core Admin
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-slate-300">
                        <User className="h-5 w-5" />
                        <span className="font-medium">{simulatedUser.username} ({simulatedUser.role.toUpperCase()})</span>
                    </div>
                    <button 
                        onClick={handleLogout} 
                        className="text-slate-400 hover:text-red-400 transition-colors p-2 rounded-full hover:bg-slate-800"
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </header>

            <div className="flex flex-1">
                <nav className="w-56 bg-slate-900 border-r border-slate-800 p-4 flex flex-col gap-2">
                    <button 
                        onClick={() => setCurrentView('dashboard')}
                        className={`w-full text-left py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center gap-3 ${
                            currentView === 'dashboard' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                    >
                        <Zap size={20} /> Dashboard
                    </button>
                    <button 
                        onClick={() => setCurrentView('users')}
                        className={`w-full text-left py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center gap-3 ${
                            currentView === 'users' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                    >
                        <Users size={20} /> User Management
                    </button>
                    <button 
                        onClick={() => setCurrentView('menu')}
                        className={`w-full text-left py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center gap-3 ${
                            currentView === 'menu' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                    >
                        <Utensils size={20} /> Menu Management
                    </button>
                </nav>

                <main className="flex-1 p-8">
                    <h2 className="text-3xl font-extrabold text-white mb-8">
                        {currentView === 'dashboard' && 'System Overview'}
                        {currentView === 'users' && 'Staff Accounts'}
                        {currentView === 'menu' && 'Restaurant Menu'}
                    </h2>
                    
                    {currentView === 'dashboard' && <DashboardView />}
                    {currentView === 'users' && (
                        <UserManagementView 
                            users={users}
                            showNewUserModal={showNewUserModal}
                            setShowNewUserModal={setShowNewUserModal}
                            newUserForm={newUserForm}
                            setNewUserForm={setNewUserForm}
                            handleCreateUser={handleCreateUser}
                            handleChangeUserRole={handleChangeUserRole}
                            handleDeleteUser={handleDeleteUser}
                            handleUserModalClose={handleUserModalClose}
                        />
                    )}
                    {currentView === 'menu' && (
                        <MenuManagementView 
                            menuItems={menuItems}
                            setMenuItems={setMenuItems}
                            showNewMenuModal={showNewMenuModal}
                            setShowNewMenuModal={setShowNewMenuModal}
                            newMenuForm={newMenuForm}
                            setNewMenuForm={setNewMenuForm}
                            handleCreateMenuItem={handleCreateMenuItem}
                            editingMenuItem={editingMenuItem}
                            setEditingMenuItem={setEditingMenuItem}
                            handleUpdateMenuItem={handleUpdateMenuItem}
                            handleEditMenuItem={handleEditMenuItem}
                            handleToggleAvailability={handleToggleAvailability}
                            handleMenuModalClose={handleMenuModalClose}
                        />
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;