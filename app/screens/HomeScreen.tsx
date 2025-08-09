import CustomButton from "@/components/customButtons/CustomButton";
import DraggableNote from "@/components/DraggableNote";
import React, { useContext } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import { AppContext, defaultNotes } from "../context/AppContext";

export default function HomeScreen() {
  const { notes, setNotes, resetNotes } = useContext(AppContext);

  const handleResetUI = () => {
    setNotes(defaultNotes);
  };
  return (
    <SafeAreaView>
      <View style={styles.btnContainer}>
        <CustomButton content="Add" />
        <CustomButton content="ResetUI" onPress={resetNotes} />
      </View>
      <View style={{ flex: 1 }}>
        {notes.map(note => (
          <DraggableNote key={note.id} note={note} />
        ))}
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 5
  }
})