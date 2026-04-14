import { createContext, useContext, useState, ReactNode } from 'react';

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  profilePhoto: string | null;
}

interface UserContextType {
  userProfile: UserProfile;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  uploadProfilePhoto: (file: File) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    fullName: 'Citizen User',
    email: 'citizen@demo.com',
    phone: '+91 9876543210',
    profilePhoto: null,
  });

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  };

  const uploadProfilePhoto = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUserProfile((prev) => ({ ...prev, profilePhoto: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <UserContext.Provider value={{ userProfile, updateUserProfile, uploadProfilePhoto }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
