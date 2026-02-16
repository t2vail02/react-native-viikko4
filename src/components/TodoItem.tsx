import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Todo } from "../type/Todo";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove?: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <View>
      <TouchableOpacity onPress={() => onToggle(todo.id)}>
        <Text style={[styles.text, todo.done && styles.done]}>{todo.text}</Text>
      </TouchableOpacity>
      {onRemove && (
        <TouchableOpacity onPress={() => onRemove(todo.id)}>
          <Text style={styles.removeButton}>Remove ❌</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    padding: 10,
  },
  removeButton: {
    color: "red",
    padding: 10,
    borderColor: "red",
    borderWidth: 1,
    borderRadius: 5,
    alignSelf: "flex-start",
    marginTop: 5,
  },
  done: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});
