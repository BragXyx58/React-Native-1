import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.text}>Profile Creator</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 90,
    paddingBottom: 15
  },
  text:{
    color: "white",
    fontSize: 22,
    fontWeight: 'bold'
  }
});