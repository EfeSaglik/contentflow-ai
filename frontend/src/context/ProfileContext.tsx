import React, { createContext, useContext, useState } from 'react';

interface BusinessProfile {
    name: string;
    sector: string;
    target: string;
    tone: string;
    location: string;
}

interface ProfileContextType {
    profile: BusinessProfile;
    updateProfile: (updates: Partial<BusinessProfile>) => void;
}

const defaultProfile: BusinessProfile = {
    name: 'Premium Boutique',
    sector: 'Moda & Tekstil',
    target: 'Lüks Segment Genç Yetişkinler',
    tone: 'Lüks & Seçkin',
    location: 'İstanbul/Kadıköy',
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [profile, setProfile] = useState<BusinessProfile>(() => {
        const saved = localStorage.getItem('cfai_profile');
        return saved ? JSON.parse(saved) : defaultProfile;
    });

    const updateProfile = (updates: Partial<BusinessProfile>) => {
        const newProfile = { ...profile, ...updates };
        setProfile(newProfile);
        localStorage.setItem('cfai_profile', JSON.stringify(newProfile));
    };

    return (
        <ProfileContext.Provider value={{ profile, updateProfile }}>
            {children}
        </ProfileContext.Provider>
    );
};

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (!context) throw new Error('useProfile must be used within a ProfileProvider');
    return context;
};
