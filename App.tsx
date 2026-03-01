import React from 'react';
import { SafeAreaView } from 'react-native';
import { TasksScreen } from './src/screens/TasksScreen';

function App(): JSX.Element {
  return (
      <SafeAreaView style={{ flex: 1 }}>
        <TasksScreen />
      </SafeAreaView>
  );
}

export default App;