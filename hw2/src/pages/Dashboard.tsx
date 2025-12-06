import React, { useState, useEffect, useMemo } from 'react';
import { Select, MenuItem, FormControl, InputLabel, Skeleton, Box } from '@mui/material';
import PetCard from '../components/PetCard/PetCard';
import type { Pet, PetAction } from './types';
import petData from '../data/pets.json';

const Dashboard = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [speciesFilter, setSpeciesFilter] = useState('all');

  // Загрузка данных с имитацией задержки
  useEffect(() => {
    setTimeout(() => {
      setPets(petData as Pet[]);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredPets = useMemo(() => {
    if (speciesFilter === 'all') {
      return pets;
    }
    return pets.filter(pet => pet.species === speciesFilter);
  }, [pets, speciesFilter]);

  const uniqueSpecies = useMemo(() => ['all', ...Array.from(new Set(pets.map(p => p.species)))], [pets]);

  return (
    <div>
        <div className="dashboard-header">
            <h1>Кибер-Зоопарк 2077</h1>
            <FormControl sx={{ m: 1, minWidth: 200 }}>
                <InputLabel id="species-filter-label">Фильтр по виду</InputLabel>
                <Select
                    labelId="species-filter-label"
                    value={speciesFilter}
                    label="Фильтр по виду"
                    onChange={(e) => setSpeciesFilter(e.target.value)}
                >
                    {uniqueSpecies.map(species => (
                        <MenuItem key={species} value={species}>{species === 'all' ? 'Все виды' : species}</MenuItem>
                    ))}
                </Select>
            </FormControl>
        </div>
      
        <div className="dashboard-grid">
            {loading ? (
                Array.from(new Array(6)).map((_, index) => (
                    <Box key={index}>
                        <Skeleton variant="rectangular" height={118} />
                        <Skeleton />
                        <Skeleton width="60%" />
                    </Box>
                ))
            ) : (
                filteredPets.map(pet => <PetCard key={pet.id} initialPet={pet} />)
            )}
        </div>
    </div>
  );
};

export default Dashboard;