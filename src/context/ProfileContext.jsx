import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ProfileContext = createContext(null);

const DEFAULT_PROFILE = {
  name: "Shreyansh shah",
  about: "Hey there, I am learning from coding monk",
  image:
    "https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=400&q=80",
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const stored = localStorage.getItem(
      "chat-app-profile"
    );

    if (stored) {
      try {
        return {
          ...DEFAULT_PROFILE,
          ...JSON.parse(stored),
        };
      } catch {
        return DEFAULT_PROFILE;
      }
    }

    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    localStorage.setItem(
      "chat-app-profile",
      JSON.stringify(profile)
    );
  }, [profile]);

  const updateProfileName = (name) => {
    setProfile((previous) => ({
      ...previous,
      name,
    }));
  };

  const updateProfileAbout = (about) => {
    setProfile((previous) => ({
      ...previous,
      about,
    }));
  };

  const updateProfileImage = (image) => {
    setProfile((previous) => ({
      ...previous,
      image,
    }));
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        updateProfileName,
        updateProfileAbout,
        updateProfileImage,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}