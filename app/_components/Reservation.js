import React from 'react'
import DateSelector from './DateSelector'
import ReservationForm from './ReservationForm'
import { getBookedDatesByCabinId, getSettings } from '../_lib/data-service'
import { auth } from '../_lib/auth'
import LoginMessage from './LoginMessage'

export default async function Reservation({cabin}) {

  const session = await auth();

    // make the data fetching as close as possible to the component, so as to avoid the blocking UI. and only the particular UI will block. 

    const [ settings, bookedDates] = await Promise.all([
        getSettings(),
        getBookedDatesByCabinId(cabin.id)
      ])

  return (
    <div className="grid grid-cols-2 border border-primary-800">
    <DateSelector 
    cabin={cabin}
    settings={settings}
    bookedDates={bookedDates}
    />
    {
      session ? 
      <ReservationForm cabin={cabin}  user={session.user} />
      : <LoginMessage />
    }
  </div>
  )
}
