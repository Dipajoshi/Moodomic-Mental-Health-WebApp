import React from 'react';
import DoctorHeader from '../../Components/Doctor/DoctorHeader';
import AppointmentsTable from '../../Components/Doctor/Appointment/AppointmentsTable';

function Appointments() {
  return (
    <div>
      <DoctorHeader />
      <AppointmentsTable />
    </div>
  );
}

export default Appointments;
