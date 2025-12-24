"use client";
import { UserI, UsersAPIResponse } from "@/interfaces/user";

import { createContext, ReactNode, useEffect, useState } from "react";

export const UserInformation = createContext<{
  userData: UserI[] | null;
  setUserData: (value: UserI[] | null) => void;
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  getUserInformation: () => void;
}>({
  userData: null,
  setUserData: () => {},
  isLoading: false,
  setIsLoading: () => {},
  getUserInformation: () => {},
});
export default function UserInformationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userData, setUserData] = useState<UserI[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function getUserInformation() {
    setIsLoading(true);
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/users`
    );
    const data: UsersAPIResponse = await response.json();

    setUserData(data.users);
    setIsLoading(false);
  }
  useEffect(() => {
    getUserInformation();
  }, []);

  return (
    <UserInformation.Provider
      value={{
        userData,
        setUserData,
        isLoading,
        setIsLoading,
        getUserInformation,
      }}
    >
      {children}
    </UserInformation.Provider>
  );
}
