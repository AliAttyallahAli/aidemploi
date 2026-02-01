'use client';

import { useState, useEffect } from 'react';
import { trainingPrograms as initialTrainings, type Training } from '@/app/training/data';

const STORAGE_KEY = 'aideemploi-trainings';

const getLocalStorage = () => {
    if (typeof window !== 'undefined') {
        return window.localStorage;
    }
    return null;
}

export function useTrainings() {
    const [trainings, setTrainings] = useState<Training[]>(initialTrainings);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const localStorage = getLocalStorage();
        if (!localStorage) {
            setLoading(false);
            return;
        };

        try {
            const storedItems = localStorage.getItem(STORAGE_KEY);
            if (storedItems) {
                setTrainings(JSON.parse(storedItems));
            } else {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTrainings));
                setTrainings(initialTrainings);
            }
        } catch (error) {
            console.error("Failed to read from local storage", error);
            setTrainings(initialTrainings);
        } finally {
            setLoading(false);
        }
    }, []);

    const addTraining = (newTrainingData: Omit<Training, 'id'>) => {
        const localStorage = getLocalStorage();
        if (!localStorage) return;

        setTrainings(prevTrainings => {
            const newId = (Math.max(0, ...prevTrainings.map(t => parseInt(t.id, 10)).filter(id => !isNaN(id))) + 1).toString();
            const trainingWithId: Training = { ...newTrainingData, id: newId };
            
            const updatedTrainings = [...prevTrainings, trainingWithId];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTrainings));
            return updatedTrainings;
        });
    };

    return { trainings, loading, addTraining };
}
