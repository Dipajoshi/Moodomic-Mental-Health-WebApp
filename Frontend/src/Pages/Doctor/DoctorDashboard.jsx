import React from 'react'
import DoctorHeader from '../../Components/Doctor/DoctorHeader.jsx'
import DoctorGreeting from '../../Components/Doctor/Dashboard/DoctorGreeting.jsx';
import StatsGrid from '../../Components/Doctor/Dashboard/StatsGrid.jsx.jsx';
import AppointmentsToday from '../../Components/Doctor/Dashboard/AppointmentsToday.jsx';
import QuickAccess from '../../Components/Doctor/Dashboard/QuickAccess.jsx';
import Quotes from '../../Components/Doctor/Dashboard/Quotes.jsx' 

const DoctorDashboard = () => {
  return (
    <div>
      <DoctorHeader />
      <div className='pt-20'>
      <DoctorGreeting/>
      <QuickAccess/>
      <Quotes/>
      {/* <StatsGrid/>
      <AppointmentsToday/> */}
      </div>
    </div>
  )
}

export default DoctorDashboard
