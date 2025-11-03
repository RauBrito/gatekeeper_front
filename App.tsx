//@ts-ignore
import "./global.css";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RegisterScreen from "./src/views/Guest/Register/RegisterScreen";
import { NavigationContainer } from "@react-navigation/native";
import {useFonts} from 'expo-font'
import LoginScreen from "./src/views/Guest/Login/LoginScreen";

const Stack = createNativeStackNavigator();

export default function App() {

  const [loaded, error] = useFonts({
    'Poppins-Regular': require('./assets/Fonts/Poppins-Regular.ttf'),
    'Poppins-Medium': require('./assets/Fonts/Poppins-Medium.ttf'),
    'Poppins-Semibold': require('./assets/Fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('./assets/Fonts/Poppins-Bold.ttf'),
  });

  if (!loaded || error !== null) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Register"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        {/* <Stack.Screen name="Details" component={DetailsScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/**
 * Safe Area View => node_modules => react_native => Libraries => Components => SafeAreaView => SafeAreaView.d.ts
 * Fix: import {SafeAreaView} from 'react-native-safe-area-context' => export default SafeAreaView
 * 
 * 
 * eas build --platform android --profile preview #old
 * eas build --platform android --profile production
 * eas submit --platform android
 * 
 * old font 'Cascadia Code'
 */
