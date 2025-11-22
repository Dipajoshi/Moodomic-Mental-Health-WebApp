import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';
import AdminDashboardHome from '../Components/AdminDashboardHome'

const AdminDashboard = () => {
  return (
    <div>
      <AdminHeader/>
     <div className='flex-1 '>
      <AdminSidebar/>
      <div className='pl-[15rem] pt-[5rem] p-4'>
      <AdminDashboardHome/>
      </div>
      </div>
    </div>
  )
}

export default AdminDashboard
