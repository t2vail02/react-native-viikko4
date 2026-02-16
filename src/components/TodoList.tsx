import { FlatList } from 'react-native';
import { Todo } from '../type/Todo';
import TodoItem from './TodoItem';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function TodoList({ todos, onToggle, onRemove }: Props) {
  return (
    <FlatList
      data={todos}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TodoItem todo={item} onToggle={onToggle} onRemove = {onRemove} />
      )}
    />
  );
}
