import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

import UserDetails from '../screens/UserDetails';

function HomeStackNavigation(){
    return(
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: "#333" },
                headerTintColor: "#fff",
                headerTitleStyle: { fontWeight: "600" },
            }}
        >
            
            <Stack.Screen name="User Details" component={UserDetails}/>
        </Stack.Navigator>
    )
}

export default function Navigator(){
    return(
        <NavigationContainer>
            <HomeStackNavigation />
        </NavigationContainer> 
    )
}