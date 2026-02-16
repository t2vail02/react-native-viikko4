import { useReducer } from 'react';
import { Todo } from '../type/Todo';


type Action =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'REMOVE_TODO'; payload: string };


const todoReducer = (todos: Todo[], action: Action): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO':
      return [
        ...todos,
        {
          id: todos.length + 1 + '',
          text: action.payload,
          done: false
        }
      ];
    case 'TOGGLE_TODO':
      return todos.map(todo =>
        todo.id === action.payload ? { ...todo, done: !todo.done } : todo
      );
    case 'REMOVE_TODO':
      return todos.filter(todo => todo.id !== action.payload);
    default:
      return todos;
  }
};


export const useTodos = (initialTodos: Todo[] = []) => {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);

  const addTodo = (text: string) => dispatch({ type: 'ADD_TODO', payload: text });
  const toggleTodo = (id: string) => dispatch({ type: 'TOGGLE_TODO', payload: id });
  const removeTodo = (id: string) => dispatch({ type: 'REMOVE_TODO', payload: id });

  return { todos, addTodo, toggleTodo, removeTodo };
};
