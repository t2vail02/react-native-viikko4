import { useEffect, useState } from 'react';
import {
  Button,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TodoList from './src/components/TodoList';
import { Todo } from './src/type/Todo';


const STORAGE_KEY = '@todolist';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState<string>('');

  useEffect(() => {
    loadTodos();
  }, []);

  useEffect(() => {
    saveTodos();
  }, [todos]);

  const loadTodos = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      setTodos(JSON.parse(data));
    }
  };

  const saveTodos = async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  };

  const addTodo = () => {
    if (text.trim().length === 0) return;

    setTodos(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text,
        done: false
      }
    ]);

    setText('');
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      

      <TodoList todos={todos} onToggle={toggleTodo} />

      <TextInput
        placeholder="New task..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Add task" onPress={addTodo} />

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  }
});
