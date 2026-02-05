import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

export default function Main() {
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (text.trim()) {
      setTasks([
        ...tasks, 
        { key: Date.now().toString(), title: text, isDone: false }
      ]);
      setText('');
    }
  };

  const deleteTask = (key) => {
    setTasks((prevTasks) => {
      return prevTasks.filter(task => task.key !== key);
    });
  };

  const toggleTask = (key) => {
    setTasks(
      tasks.map(item => 
        item.key === key ? { ...item, isDone: !item.isDone } : item
      )
    );
  };

  return (
    <View style={styles.main}>
      
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="New Task" 
          placeholderTextColor="#aaa"
          onChangeText={setText}
          value={text}
        />
        <Button title='Add' color="#4caf50" onPress={addTask} />
      </View>

      <FlatList 
        data={tasks}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            
            <Text style={[styles.taskText, item.isDone && styles.taskDone]}>
              {item.title}
            </Text>

            <View style={styles.buttonsWrapper}>
              
              <TouchableOpacity onPress={() => toggleTask(item.key)}>
                <Text style={styles.icon}>✅</Text>
              </TouchableOpacity>

              <View style={{width: 15}}/>

              <TouchableOpacity onPress={() => deleteTask(item.key)}>
                <Text style={styles.icon}>❌</Text>
              </TouchableOpacity>
            
            </View>
          </View>
        )}
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#333',
    paddingTop: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: 'white',
    color: 'white',
    width: '70%',
    padding: 10,
    fontSize: 16
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: '#444',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskText: {
    color: 'white',
    fontSize: 16,
    flex: 1, 
    marginRight: 10 
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: 'gray'
  },
  buttonsWrapper: {
    flexDirection: 'row', 
    alignItems: 'center'
  },
  icon: {
    fontSize: 20 
  }
});