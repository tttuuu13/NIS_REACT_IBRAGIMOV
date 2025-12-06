import React, { useReducer, useCallback, useRef, useEffect } from 'react';
import type { Pet, PetAction } from './types';
import { useEventLog } from '../../hooks/useEventLog';
import { usePetLifecycle } from '../../hooks/usePetLifecycle';
import { ActionButton } from '../PetActions/ActionButton.styled';
import styles from './PetCard.module.scss';

const petReducer = (state: Pet, action: PetAction): Pet => {
  switch (action.type) {
    case 'FEED':
      return { ...state, energy: Math.min(100, state.energy + 15) };
    case 'LEVEL_UP':
      return { ...state, level: state.level + 1 };
    case 'PET':
      return { ...state, mood: 'happy' };
    case 'RESET':
      return action.payload;
    case 'DECREASE_ENERGY':
      return { ...state, energy: Math.max(0, state.energy - 5) };
    case 'SET_MOOD':
      return { ...state, mood: action.payload };
    default:
      return state;
  }
};

interface PetCardProps {
  initialPet: Pet;
}

const PetCard: React.FC<PetCardProps> = ({ initialPet }) => {
  const [pet, dispatch] = useReducer(petReducer, initialPet);
  const { addEvent } = useEventLog();
  const avatarRef = useRef<HTMLImageElement>(null);

  // Кастомный хук для управления жизненным циклом
  usePetLifecycle({ energy: pet.energy, dispatch, name: pet.name });
  
  const isUnavailable = pet.energy === 0;

  // Динамическая тень в зависимости от настроения
  const cardStyle = {
    boxShadow: `0 8px 16px ${
      pet.mood === 'happy'
        ? 'rgba(76, 175, 80, 0.4)'
        : pet.mood === 'sad'
        ? 'rgba(244, 67, 54, 0.4)'
        : 'rgba(0, 0, 0, 0.1)'
    }`,
    position: 'relative' as 'relative',
  };

  // Эффект при обновлении аватара (useRef)
  useEffect(() => {
    if (avatarRef.current) {
      avatarRef.current.style.transition = 'none';
      avatarRef.current.style.transform = 'scale(1.2)';
      setTimeout(() => {
        if(avatarRef.current) {
          avatarRef.current.style.transition = 'transform 0.3s ease-in-out';
          avatarRef.current.style.transform = 'scale(1)';
        }
      }, 100);
    }
  }, [pet.avatar]);

  // Мемоизированные колбэки для действий
  const handleFeed = useCallback(() => {
    dispatch({ type: 'FEED' });
    addEvent(`Вы покормили ${pet.name}. Энергия +15.`);
  }, [addEvent, pet.name]);

  const handleLevelUp = useCallback(() => {
    dispatch({ type: 'LEVEL_UP' });
    addEvent(`${pet.name} получил(а) новый уровень!`);
  }, [addEvent, pet.name]);

  const handlePet = useCallback(() => {
    dispatch({ type: 'PET' });
    addEvent(`Вы погладили ${pet.name}. Настроение улучшилось!`);
  }, [addEvent, pet.name]);

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET', payload: initialPet });
    addEvent(`Состояние ${pet.name} сброшено до исходного.`);
  }, [addEvent, pet.name, initialPet]);

  return (
    <div className={styles.card} style={cardStyle}>
       {isUnavailable && <div className={styles.disabledOverlay}>НЕДОСТУПЕН</div>}
      <img ref={avatarRef} src={pet.avatar} alt={pet.name} className={styles.avatar} />
      <div className={styles.info}>
        <h2 className={styles.name}>{pet.name}</h2>
        <p className={styles.species}>Вид: {pet.species}</p>
      </div>
      <div className={styles.stats}>
        <span>Настроение: {pet.mood}</span>
        <span>Энергия: {pet.energy}%</span>
        <span>Уровень: {pet.level}</span>
      </div>
      <div className={styles.actions}>
        <ActionButton onClick={handleFeed} disabled={isUnavailable}>Кормить</ActionButton>
        <ActionButton onClick={handlePet} disabled={isUnavailable}>Погладить</ActionButton>
        <ActionButton onClick={handleLevelUp} disabled={isUnavailable}>Уровень ↑</ActionButton>
        <ActionButton onClick={handleReset}>Сброс</ActionButton>
      </div>
    </div>
  );
};

// Оптимизация с помощью React.memo
export default React.memo(PetCard);