import { useEffect } from 'react';

type UsePetLifecycleParams = {
  energy: number;
  dispatch: React.Dispatch<any>;
  name: string;
};

const ENERGY_DECREASE_INTERVAL = 5000;

export const usePetLifecycle = ({ energy, dispatch, name }: UsePetLifecycleParams) => {
  useEffect(() => {
    if (energy === 0) return;

    const timer = setInterval(() => {
      dispatch({ type: 'DECREASE_ENERGY' });
    }, ENERGY_DECREASE_INTERVAL);

    return () => clearInterval(timer);
  }, [energy, dispatch, name]);

  useEffect(() => {
    if (energy > 60) {
      dispatch({ type: 'SET_MOOD', payload: 'happy' });
    } else if (energy > 20 && energy <= 60) {
      dispatch({ type: 'SET_MOOD', payload: 'neutral' });
    } else if (energy > 0 && energy <= 20) {
      dispatch({ type: 'SET_MOOD', payload: 'sad' });
    }
  }, [energy, dispatch]);
};