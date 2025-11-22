import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';
import UserList from '../Components/ManageUser/UserList';

const ManageUser = () => {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <AdminSidebar />
        <div className='flex-1 pl-[15rem] pt-[5rem] p-8'>
          <UserList />
        </div>
      </div>
    </div>
  );
};

export default ManageUser;
