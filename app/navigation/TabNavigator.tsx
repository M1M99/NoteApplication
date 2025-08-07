import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import HomeScreen from "../screens/HomeScreen";
import { Ionicons } from "@expo/vector-icons";
import HomeStack from "../screens/Stack/HomeStack";
import NoteStack from "../screens/Stack/NoteStack";

const Tab = createBottomTabNavigator();
function TabNavigator() {
    return (
        <Tab.Navigator screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
                let icon: string | any = route.name === 'Home' ? 'home' : route.name === "Notes" ? 'clipboard' : undefined;
                return <Ionicons name={icon} size={size} color={color} />
            }
        })}>
            <Tab.Screen name="Home" component={HomeStack} />
            <Tab.Screen name="Notes" component={NoteStack} />
        </Tab.Navigator >
    )
}

export default TabNavigator
