import { AppContext, Note } from "@/app/context/AppContext";
import React, { useContext, useEffect, useRef } from "react";
import { Animated, PanResponder, StyleSheet, Text, View } from "react-native";

export default function DraggableNote({ note }: { note: Note }) {
    const { notes, setNotes } = useContext(AppContext);

    const pan = useRef(new Animated.ValueXY(note.position)).current;
    useEffect(() => {
        pan.setValue({ x: note.position.x, y: note.position.y });
    }, [note.position.x, note.position.y]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: (evt, gestureState) => {
                const { locationY } = evt.nativeEvent;
                return locationY <= 40;
            },
            onPanResponderGrant: () => {
                pan.setOffset({
                    x: pan.x._value,
                    y: pan.y._value,
                });
                pan.setValue({ x: 0, y: 0 });
            },
            onPanResponderMove: Animated.event(
                [null, { dx: pan.x, dy: pan.y }],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: () => {
                pan.flattenOffset();
                const updatedNotes = notes.map(n =>
                    n.id === note.id
                        ? { ...n, position: { x: pan.x._value, y: pan.y._value } }
                        : n
                );
                setNotes(updatedNotes);
            },
        })
    ).current;

    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={[styles.noteBox, pan.getLayout()]}
        >
            <Text style={styles.titleText}>
                {typeof note.title === "string" ? note.title : JSON.stringify(note.title)}
            </Text>
            <View style={styles.content}>
                <Text>
                    {typeof note.content === "string" ? note.content : JSON.stringify(note.content)}
                </Text>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    noteBox: {
        width: 250,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ccc",
        backgroundColor: "#fff",
        overflow: "hidden",
        elevation: 5,
        position: "absolute",
    },
    titleBar: {
        height: 40,
        backgroundColor: "#333",
        justifyContent: "center",
        paddingHorizontal: 10,
    },
    titleText: {
        color: "white",
        fontWeight: "bold",
    },
    content: {
        padding: 15,
    },
});
