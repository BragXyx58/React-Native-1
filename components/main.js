import { StyleSheet, Text, View, Button } from 'react-native'; 

export default function Main() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Hello</Text>
      <Text style={styles.text}>This is the first app</Text>
      <Button title='Press me'/>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1, 
    backgroundColor: '#3f3f3fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  title: {
    color: "white",
    fontSize: 25,
    fontWeight: 'bold'
  },
  text: {
    color: "white",
  }
});