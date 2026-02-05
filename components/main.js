import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Image, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function Main() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [address, setAddress] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [saved, setSaved] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.main}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <View style={styles.avatarContainer}>
           <Image 
              source={ avatar ? { uri: avatar } : { uri: 'https://via.placeholder.com/150' } } 
              style={styles.avatar} 
           />
           {!saved && <Button title="Photo" onPress={pickImage} />}
        </View>

        {!saved ? (
          <View style={styles.form}>
            <TextInput 
              style={styles.input} 
              placeholder="Name" 
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Phone (555) 000-0000" 
              placeholderTextColor="#888"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Email" 
              placeholderTextColor="#888"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Born (MM/DD/YYYY)" 
              placeholderTextColor="#888"
              value={dob}
              onChangeText={setDob}
            />
            <TextInput 
              style={[styles.input, styles.textArea]} 
              placeholder="Address" 
              placeholderTextColor="#888"
              multiline
              value={address}
              onChangeText={setAddress}
            />

            <View style={styles.btnWrap}>
              <Button title="Save" color="#4caf50" onPress={() => setSaved(true)} />
            </View>
          </View>
        ) : (
          <View style={styles.info}>
            <Text style={styles.textVal}>{name}</Text>
            <Text style={styles.textLabel}>Phone: {phone}</Text>
            <Text style={styles.textLabel}>Email: {email}</Text>
            <Text style={styles.textLabel}>Born: {dob}</Text>
            <Text style={styles.textLabel}>Address: {address}</Text>
            
            <View style={styles.btnWrap}>
               <Button title="Edit" onPress={() => setSaved(false)} />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#333',
  },
  scroll: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 50
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 30,
    gap: 10
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ccc'
  },
  form: {
    width: '100%',
    minWidth: 300,
    gap: 15
  },
  input: {
    backgroundColor: '#444',
    color: 'white',
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#555'
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  info: {
    width: '100%',
    alignItems: 'center',
    gap: 10
  },
  textVal: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  textLabel: {
    color: '#ccc',
    fontSize: 18,
  },
  btnWrap: {
    marginTop: 20,
    width: '100%'
  }
});