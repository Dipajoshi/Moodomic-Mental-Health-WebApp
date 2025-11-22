import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';

const Announcement = () => {
  return (
    <div>
      <AdminHeader/>
      <div className='flex'>
      <AdminSidebar/>
      Announncement
      </div>
    </div>
  )
}

export default Announcement
