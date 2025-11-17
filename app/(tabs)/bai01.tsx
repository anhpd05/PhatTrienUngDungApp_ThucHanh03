import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [content, setContent] = useState<string>("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bài 01 - Hiển Thị Nội Dung Nhập</Text>

      <TextInput
        style={styles.textInput}
        placeholder="Nhập nội dung…"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <View style={styles.displayContainer}>
        <Text style={styles.displayLabel}>Nội dung hiển thị:</Text>
        <Text style={styles.displayText}>{content || "Chưa có nội dung"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    minHeight: 50,
    maxHeight: 120,
    marginBottom: 20,
  },
  displayContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  displayLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  displayText: {
    fontSize: 16,
    color: "#333",
    minHeight: 20,
    fontStyle: "italic",
  },
});
