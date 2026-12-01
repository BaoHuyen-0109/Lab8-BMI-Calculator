import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from '../constants/constants';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.appBarBackground,
          },
          headerTintColor: COLORS.textPrimary,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: COLORS.scaffoldBackground,
          },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'BMI CALCULATOR',
          }}
        />
        <Stack.Screen
          name="results"
          options={{
            title: 'BMI CALCULATOR RESULTS',
            headerBackButtonDisplayMode: 'minimal',
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
