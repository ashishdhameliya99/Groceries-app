import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import OnBoarding from './OnBoarding';
import { StyleSheet } from 'react-native';
import { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';

const RouterScreen = () => {
  useEffect(() => {
    // SplashScreen.hide();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <OnBoarding />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
export default RouterScreen;
