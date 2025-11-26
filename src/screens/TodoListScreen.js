import React, { useState, useEffect } from "react";
import { View, FlatList, StyleSheet, TextInput } from "react-native";
import { FAB } from "react-native-paper";
import { saveTasks, loadTasks } from "../utils/storage";
import TodoItem from "../components/TodoItem";
import AddTaskModel from "../components/AddTaskModel";

export default function TodoListScreen() {
  const [tasks, setTasks] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      const savedTasks = await loadTasks();
      // Ensure each task has a stable `id` for FlatList keys
      const normalized = savedTasks.map((t) =>
        t && t.id
          ? t
          : {
              ...t,
              id:
                Date.now().toString() + Math.random().toString(36).slice(2, 7),
            }
      );
      setTasks(normalized);
    };
    fetchTasks();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
      name: taskName,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const editTask = (id, newName) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, name: newName } : task
    );
    setTasks(updatedTasks);
  };

  const toggleCompletion = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search Tasks"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <FlatList
        data={filteredTasks}
        keyExtractor={(item, index) =>
          item && item.id ? item.id.toString() : index.toString()
        }
        renderItem={({ item }) => (
          <TodoItem
            task={item}
            onToggle={() => toggleCompletion(item.id)}
            onDelete={() => deleteTask(item.id)}
            onEdit={(newName) => editTask(item.id, newName)}
          />
        )}
      />
      <FAB
        style={styles.fab}
        icon="plus"
        color="white"
        onPress={() => setIsModalVisible(true)}
      />
      <AddTaskModel
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onAddTask={addTask}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#634992" },
  searchBarContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  searchBar: {
    width: "70%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 20,
    backgroundColor: "#fff",
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#B67BD8",
  },
});
