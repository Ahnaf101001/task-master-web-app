import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);
export const GameContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

/** Game data and actions. `state` is null for signed-out visitors. */
export const useGame = () => useContext(GameContext);
