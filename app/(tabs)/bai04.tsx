import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ListTodo from "../../components/bai4/list.todo";

interface TodoItem {
  id: string;
  text: string;
}

const Bai04 = () => {
  const [todoText, setTodoText] = useState<string>("");
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const handleAddTodo = () => {
    if (todoText.trim() === "") {
      Alert.alert("Thông báo", "Vui lòng nhập nội dung todo!");
      return;
    }

    const newTodo: TodoItem = {
      id: Date.now().toString(),
      text: todoText.trim(),
    };

    setTodos([...todos, newTodo]);
    setTodoText("");
  };

  const handleDeleteTodo = (id: string) => {
    Alert.alert("Xác nhận", "Bạn có chắc chắn muốn xóa todo này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: () => {
          setTodos(todos.filter((todo) => todo.id !== id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo App</Text>

      <View style={styles.inputContainer}>
        <TextInput
          value={todoText}
          onChangeText={setTodoText}
          placeholder="Nhập nội dung todo..."
          multiline={false}
          autoCorrect={true}
          style={styles.todoInput}
          onSubmitEditing={handleAddTodo}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddTodo}>
          <Text style={styles.buttonText}>Thêm mới</Text>
        </TouchableOpacity>
      </View>

      <ListTodo todos={todos} onDeleteTodo={handleDeleteTodo} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  inputContainer: {
    marginBottom: 10,
  },
  todoInput: {
    borderColor: "#007AFF",
    borderWidth: 2,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "white",
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default Bai04;
