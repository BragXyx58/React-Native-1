import React, { useState } from 'react'; 
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Main() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.main}>
      <Text style={styles.title}>Counter</Text>
      
      <Text style={styles.countNumber}>{count}</Text>

      <View style={styles.buttonsContainer}>
        <Button title=' - ' color="#ff5c5c" onPress={handleDecrement}/>
        <View style={{width: 20}} /> 
        <Button title=' + ' color="#4caf50" onPress={handleIncrement}/>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: "white",
    fontSize: 20,
    marginBottom: 10
  },
  countNumber: {
    color: "white",
    fontSize: 60,
    fontWeight: 'bold',
    marginBottom: 30
  },
  buttonsContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
  }
});