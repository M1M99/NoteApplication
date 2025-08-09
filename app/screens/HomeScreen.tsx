import CustomButton from "@/components/customButtons/CustomButton";
import DraggableNote from "@/components/DraggableNote";
import React, { useContext, useState } from "react";
import { SafeAreaView, StyleSheet, TextInput, View } from "react-native";
import { AppContext } from "../context/AppContext";

export default function HomeScreen() {
  const { notes, setNotes, resetNotes } = useContext(AppContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAddNote = () => {
    const spacing = 80;
    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content.");
      return;
    }
    const newNote = {
      id: (notes.length + 1).toString(),
      title: String(title),
      content: String(content),
      position: { x: 0, y: notes.length * spacing },
    };
    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
  };

  return (
    <SafeAreaView>
      <View style={styles.inputContainer}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          style={styles.input}
        />
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Content"
          style={styles.input}
        />
      </View>
      <View style={styles.btnContainer}>
        <CustomButton content="Add" onPress={handleAddNote} />
        <CustomButton content="ResetUI" onPress={resetNotes} />
      </View>
      <View style={{ flex: 1 }}>
        {notes.map(note => (
          <DraggableNote
            key={note.id + note.position.x + note.position.y}
            note={note}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginHorizontal: 20,
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginVertical: 5,
  },
  btnContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginVertical: 5,
  },
});
