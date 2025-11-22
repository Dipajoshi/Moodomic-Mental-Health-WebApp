import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';

const Setting = () => {
  return (
    <div>
        <AdminHeader/>
        <div className='flex'>
      <AdminSidebar/>
      setting
      </div>
    </div>
  )
}

export default Setting
