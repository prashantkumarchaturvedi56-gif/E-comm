"use client"

import { app } from "@/firebase/client";
import { createContext } from "react";

export const FirebaseContext = createContext(app)

export function FirebaseProvider({children}: {children: React.ReactNode}) {
    return (
        <FirebaseContext.Provider value={app}>
            {children}
        </FirebaseContext.Provider>
    )
}
