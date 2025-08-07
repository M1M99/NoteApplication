import DraggableNote from "@/components/DraggableNote";
import React, { useContext } from "react";
import { View } from "react-native";
import { AppContext } from "../context/AppContext";

export default function HomeScreen() {
  const { notes } = useContext(AppContext);

  return (
    <View style={{ flex: 1 }}>
      {notes.map(note => (
        <DraggableNote key={note.id} note={note} />
      ))}
    </View>
  );
}
