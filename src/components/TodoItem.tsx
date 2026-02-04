import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Todo } from '../type/Todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
}

export default function TodoItem({ todo, onToggle }: Props) {
  return (
    <TouchableOpacity onPress={() => onToggle(todo.id)}>
      <Text style={[styles.text, todo.done && styles.done]}>
        {todo.text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    padding: 10
  },
  done: {
    textDecorationLine: 'line-through',
    color: 'gray'
  }
});
