import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Character } from './types';

interface CharactersProviderProps {
  children: (characters: Character[], loading: boolean) => ReactNode;
}

const CharactersProvider: React.FC<CharactersProviderProps> = ({ children }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('https://hp-api.onrender.com/api/characters')
      .then((res) => res.json())
      .then((res: Character[]) => setCharacters(res))
      .finally(() => setLoading(false));
  }, []);

  return <>{children(characters, loading)}</>;
};

export default CharactersProvider;