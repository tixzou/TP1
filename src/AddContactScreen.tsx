import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ContactItem, RootStackParamList } from './HomeScreen';
import { theme } from './theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AddContact'>;
const CONTACTS_KEY = 'contacts';
const FLASH_KEY = 'flash_message';

function AddContactScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleAdd = async () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !cleanPhone) {
      setError('Nom et telephone sont obligatoires.');
      return;
    }

    try {
      setError('');
      const saved = await AsyncStorage.getItem(CONTACTS_KEY);
      const contacts: ContactItem[] = saved
        ? (JSON.parse(saved) as ContactItem[])
        : [];

      const newContact: ContactItem = {
        id: String(Date.now()),
        name: cleanName,
        phone: cleanPhone,
      };

      await AsyncStorage.setItem(
        CONTACTS_KEY,
        JSON.stringify([...contacts, newContact]),
      );
      await AsyncStorage.setItem(FLASH_KEY, 'Contact ajoute');
      navigation.goBack();
    } catch {
      setError('Impossible d ajouter le contact.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Ajouter un contact</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Nom"
          placeholderTextColor={theme.muted}
          style={styles.input}
        />
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="Telephone"
          placeholderTextColor={theme.muted}
          keyboardType="phone-pad"
          style={styles.input}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button title="Ajouter" onPress={handleAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: theme.background,
  },
  form: {
    width: '100%',
    maxWidth: 360,
    gap: 10,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 14,
    backgroundColor: theme.card,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: theme.text,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: theme.text,
    backgroundColor: '#f8fafc',
  },
  error: {
    color: theme.danger,
  },
});

export default AddContactScreen;
