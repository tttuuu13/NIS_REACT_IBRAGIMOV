import { useContext } from 'react';
import { EventContext } from '../context/EventContext';

export const useEventLog = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('должен использоваться внутри EventProvider');
  }
  return context;
};