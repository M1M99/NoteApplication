import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useEffect, useState } from "react";

export type Note = {
  id: string;
  title: string;
  content: string;
  position: { x: number; y: number };
};

interface AppContextType {
  notes: Note[];
  setNotes: (notes: Note[]) => void;
}

export const AppContext = createContext<AppContextType>({
  notes: [],
  setNotes: () => { },
});
const defaultNotes: Note[] = [
  { id: "1", title: "Be Smart", content: "Become High IQ Persons", position: { x: 0, y: 0 } },
  { id: "2", title: "Code C#", content: "Become Best Engineer", position: { x: 0, y: 100 } },
  { id: "3", title: "Code JS", content: "Become Best Engineer", position: { x: 0, y: 200 } },
];

export default function AppProvider({ children }: { children: ReactNode }) {
  const [notes, setNotesState] = useState<Note[]>([]);

  useEffect(() => {
    const load = async () => {
      const saved = await AsyncStorage.getItem("notes");
      if (saved) {
        setNotesState(JSON.parse(saved));
      } else {
        setNotesState(defaultNotes);
        await AsyncStorage.setItem("notes", JSON.stringify(defaultNotes));
      }
    };
    load();
  }, []);

  const setNotes = (newNotes: Note[]) => {
    setNotesState(newNotes);
    AsyncStorage.setItem("notes", JSON.stringify(newNotes));
  };

  return (
    <AppContext.Provider value={{ notes, setNotes }}>
      {children}
    </AppContext.Provider>
  );
}
