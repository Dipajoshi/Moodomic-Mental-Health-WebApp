// src/Pages/ManageDoctor.jsx
import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';
import DoctorList from '../Components/ManageDoctor/DoctorList';

const ManageDoctor = () => {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <AdminSidebar />
        <div className='flex-1 pl-[15rem] pt-[5rem] p-4'>
          <h2 className='text-xl font-semibold mb-4'>Manage Doctors</h2>
          <DoctorList />
        </div>
      </div>
    </div>
  );
};

export default ManageDoctor;
