import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NoteScreen from "../NoteScreen";

const Stack = createNativeStackNavigator()
function NoteStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Notes" component={NoteScreen}></Stack.Screen>
        </Stack.Navigator>
    )
}

export default NoteStack

