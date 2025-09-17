import React, { createContext, ReactNode, useContext } from 'react';
import { User } from '../stores/useAuth';

interface UserContextType {
  user: User | null;
  updateUser: (user: User) => void;
  clearUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
  user: User | null;
  updateUser: (user: User) => void;
  clearUser: () => void;
}

export const UserProvider: React.FC<UserProviderProps> = ({ 
  children, 
  user, 
  updateUser, 
  clearUser 
}) => {
  return (
    <UserContext.Provider value={{ user, updateUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUserContext must be used within a UserProvider');
  }
  return context;
};
