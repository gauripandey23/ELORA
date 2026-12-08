
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

type AuthContextType = {
  user: User | null;
  isLoggedIn: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updatePhone: (phone: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getPhoneKey = (email: string) =>
  `elora-phone-${email.toLowerCase().trim()}`;

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? (JSON.parse(savedUser) as User) : null;
    } catch {
      return null;
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return Boolean(localStorage.getItem("token"));
  });

  // Login and restore the previously saved phone number
  const login = (token: string, user: User) => {
    let savedPhone = "";

    const phoneKey = getPhoneKey(user.email);

    // First check the separately saved phone number
    savedPhone = localStorage.getItem(phoneKey) || "";

    // Fallback: recover phone from an existing user object if available
    if (!savedPhone) {
      try {
        const existingUser = localStorage.getItem("user");

        if (existingUser) {
          const parsedUser = JSON.parse(existingUser) as User;

          if (
            parsedUser.email.toLowerCase() === user.email.toLowerCase() &&
            parsedUser.phone
          ) {
            savedPhone = parsedUser.phone;

            localStorage.setItem(phoneKey, savedPhone);
          }
        }
      } catch {
        savedPhone = "";
      }
    }

    const updatedUser = {
      ...user,
      phone: savedPhone,
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setUser(updatedUser);
    setIsLoggedIn(true);
  };

  // Update and permanently preserve the phone in this browser
  const updatePhone = (phone: string) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      phone,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    localStorage.setItem(
      getPhoneKey(user.email),
      phone
    );

    setUser(updatedUser);
  };

  // Logout without deleting the saved phone number
  const logout = () => {
    if (user?.phone) {
      localStorage.setItem(
        getPhoneKey(user.email),
        user.phone
      );
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        logout,
        updatePhone,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export default AuthProvider;
