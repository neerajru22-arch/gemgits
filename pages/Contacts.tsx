
import React, { useState } from 'react';
import { mockContacts } from '../constants';
import type { Contact } from '../types';
import { ContactStage } from '../types';

const getStageClass = (stage: ContactStage) => {
    switch(stage) {
        case ContactStage.Won: return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
        case ContactStage.Lost: return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
        case ContactStage.Proposal: return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
        case ContactStage.Qualified: return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300";
        default: return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
}

const ContactsPage: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>(mockContacts);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Contacts</h1>
                <button className="px-4 py-2 text-sm font-medium text-white rounded-md bg-primary hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                    Add Contact
                </button>
            </div>

            <div className="overflow-x-auto bg-white rounded-lg shadow dark:bg-gray-800">
                <table className="min-w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Company</th>
                            <th scope="col" className="px-6 py-3">Stage</th>
                            <th scope="col" className="px-6 py-3">Value</th>
                            <th scope="col" className="px-6 py-3">Assigned To</th>
                            <th scope="col" className="px-6 py-3">Last Contacted</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contacts.map((contact) => (
                            <tr key={contact.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {contact.name}
                                    <div className="text-xs text-gray-500">{contact.email}</div>
                                </th>
                                <td className="px-6 py-4">{contact.company}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStageClass(contact.stage)}`}>
                                        {contact.stage}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{contact.value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</td>
                                <td className="px-6 py-4">{contact.assignedTo}</td>
                                <td className="px-6 py-4">{new Date(contact.lastContacted).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ContactsPage;
