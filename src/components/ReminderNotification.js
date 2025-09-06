import React, { useEffect } from 'react';

export default function ReminderNotification() {
  useEffect(() => {
    const interval = setInterval(() => {
      alert('Time to log your workout or steps!');
    }, 3600000); // every hour

    return () => clearInterval(interval);
  }, []);

  return null; // No UI component needed, only a periodic reminder
}
