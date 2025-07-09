'use client';

import { useState } from 'react';
import { UserForm } from '@/components/user-form';
import { UserList } from '@/components/user-list';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUserCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">User Management</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex justify-center">
          <UserForm onUserCreated={handleUserCreated} />
        </div>
        
        <div className="lg:col-span-1">
          <UserList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
}
