import { useCallback } from 'react';
import { Alert, BackHandler, Platform } from 'react-native';
import { useFocusEffect } from 'expo-router';

/**
 * Android: ask before the hardware/gesture Back closes the app. Only active
 * while the calling screen is focused, so use it on the root screen (Home);
 * the other tabs already send Back to Home first.
 */
export function useExitConfirmation() {
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== 'android') return;
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        Alert.alert(
          'Exit MediVision AI?',
          'Are you sure you want to close the app?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
          ],
          { cancelable: true },
        );
        return true; // handled: don't let the default Back close the app
      });
      return () => sub.remove();
    }, []),
  );
}
