import { persistor, store } from '@/redux/store';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    RubikGlitch: require('../assets/fonts/RubikGlitch-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="competition"
            options={({ route }) => {
              const params = route.params as { name: string };
              return {
                headerTintColor: '#a2fa37',
                headerBackButtonDisplayMode: 'minimal',
                headerTitle: params.name,
                headerTitleStyle: { color: '#fff' },
                headerStyle: { backgroundColor: '#000' },
                contentStyle: { backgroundColor: '#242020' }
              };
            }}
          />
          <Stack.Screen 
            name="top_scorers_modal"
            options={{
              presentation: 'formSheet',
              headerTitle: 'Top Scorers',
              headerTintColor: '#fff',
              headerStyle: { backgroundColor: '#000' },
              contentStyle: { backgroundColor: '#242020' }
            }}
          />
        </Stack>
        <StatusBar style="auto" />
      </PersistGate>
    </Provider>
  );
}
