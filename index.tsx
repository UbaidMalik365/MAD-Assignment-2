import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type Task = {
  id: string;
  text: string;
};

export default function HomeScreen() {
  const [task, setTask] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    if (task.trim() === '') return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: task
    };

    setTasks([...tasks, newTask]);
    setTask('');
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My To-Do List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter task..."
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskBox}>
            <Text style={styles.taskText}>{item.text}</Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#235f9c'
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop:25,
    marginBottom: 25,
    color: '#020303',
    textAlign: 'center'
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    color:'black'
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dfe6e9',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#ffffff'
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: '#0984e3',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 10
  },
  addBtnText: {
    color: 'white',
    fontWeight: 'bold'
  },
  taskBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 10,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    elevation: 3
  },
  taskText: {
    fontSize: 16,
    color: '#2d3436'
  },
  delete: {
    color: '#aa1e1e',
    fontSize: 18,
    fontWeight: 'bold'
  }
});