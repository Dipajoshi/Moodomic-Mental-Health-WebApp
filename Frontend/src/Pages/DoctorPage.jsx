import React from 'react';
import Header from '../Components/Header';
import SearchDoctors from '../Components/UserDoctor/SearchDoctors';
import SubscribedDoctor from '../Components/UserDoctor/SubscribedDoctor';
import PendingDoctors from '../Components/UserDoctor/PendingDoctor';
import DoctorPageHero from '../Components/UserDoctor/DoctorPageHero';
function DoctorPage() {
  return (
    <div>
      <Header />
      <div className='pt-20'>
        <DoctorPageHero/>
      <SubscribedDoctor/>
      <PendingDoctors/>
      <SearchDoctors />
    </div>
    </div>
  );
}

export default DoctorPage;
