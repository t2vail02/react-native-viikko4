import { useEffect, useState, useReducer } from 'react';
import {
  Button,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView
} from 'react-native';


import TodoList from './src/components/TodoList';
import { useTodos } from './src/hooks/useTodos';




export default function App() {
  const [text, setText] = useState<string>('');
  const {todos, addTodo, toggleTodo, removeTodo} = useTodos();

  const handleAddTodo = () => {
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  };


  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding"> 
      
      <TodoList todos={todos} onToggle={toggleTodo} onRemove ={removeTodo} />

      <TextInput
        placeholder="New task..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Add task" onPress={handleAddTodo} />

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
