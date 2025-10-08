import React from 'react'

const Dashboard = () => {
  return (
    <div className='p-8 max-w-3xl mx-auto bg-white '>
      <h1 className='text-2xl font-bold'>Welcome to the Dashboard</h1>
        <p className='mt-4'>This is a protected route. Only logged-in users can see this.</p>
    
        <p className='mt-4 text-sm text-gray-500'>You can manage your account settings here.</p>
        <p className='mt-4 text-sm text-gray-500'>This is a simple dashboard layout.</p>
    </div>
  )
}

export default Dashboard;
