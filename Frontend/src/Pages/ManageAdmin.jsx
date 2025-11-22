import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';
import AdminList from '../Components/ManageAdmin/AdminList';

const ManageAdmin = () => {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <AdminSidebar />
        <div className='flex-1 pl-[15rem] pt-[5rem] p-4'>
          <AdminList />
        </div>
      </div>
    </div>
  );
};

export default ManageAdmin;
