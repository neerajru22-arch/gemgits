
import React, { useState } from 'react';
import { mockUsers } from '../constants';
import type { User } from '../types';
import { UserStatus } from '../types';

const getStatusClass = (status: UserStatus) => {
    switch(status) {
        case UserStatus.Active: return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
        case UserStatus.Pending: return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
        case UserStatus.Inactive: return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    }
}

const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>(mockUsers);

    const handleStatusChange = (userId: number, newStatus: UserStatus) => {
        setUsers(users.map(user => 
            user.id === userId ? { ...user, status: newStatus } : user
        ));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>

            <div className="overflow-x-auto bg-white rounded-lg shadow dark:bg-gray-800">
                <table className="min-w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">User</th>
                            <th scope="col" className="px-6 py-3">Role</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="flex items-center px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    <img className="w-10 h-10 rounded-full" src={user.avatar} alt={`${user.name} avatar`} />
                                    <div className="pl-3">
                                        <div className="text-base font-semibold">{user.name}</div>
                                        <div className="font-normal text-gray-500">{user.email}</div>
                                    </div>
                                </th>
                                <td className="px-6 py-4 capitalize">{user.role}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(user.status)}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {user.status === UserStatus.Pending && (
                                        <button 
                                            onClick={() => handleStatusChange(user.id, UserStatus.Active)}
                                            className="font-medium text-primary-600 dark:text-primary-500 hover:underline"
                                        >
                                            Approve
                                        </button>
                                    )}
                                     {user.status === UserStatus.Active && (
                                        <button 
                                            onClick={() => handleStatusChange(user.id, UserStatus.Inactive)}
                                            className="font-medium text-red-600 dark:text-red-500 hover:underline"
                                        >
                                            Deactivate
                                        </button>
                                    )}
                                     {user.status === UserStatus.Inactive && (
                                        <button 
                                            onClick={() => handleStatusChange(user.id, UserStatus.Active)}
                                            className="font-medium text-green-600 dark:text-green-500 hover:underline"
                                        >
                                            Activate
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersPage;
