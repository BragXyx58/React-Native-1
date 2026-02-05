import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.text}>First work</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#000000ff',
    alignItems: 'center',
    padding: 20
  },
  text:{
    color:"white",
    fontSize: 18
  }
});
