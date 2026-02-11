import React, { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Contact from './Contact';
import { theme } from './theme';

export type RootStackParamList = {
  Home: undefined;
  AddContact: undefined;
  Details: { id: string; name: string; phone: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export type ContactItem = {
  id: string;
  name: string;
  phone: string;
};

const CONTACTS_KEY = 'contacts';
const FLASH_KEY = 'flash_message';

function HomeScreen({ navigation }: Props) {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  const loadContacts = useCallback(async () => {
    try {
      setError('');
      const [saved, flash] = await Promise.all([
        AsyncStorage.getItem(CONTACTS_KEY),
        AsyncStorage.getItem(FLASH_KEY),
      ]);
      if (!saved) {
        setContacts([]);
      } else {
        setContacts(JSON.parse(saved) as ContactItem[]);
      }
      if (flash) {
        setToast(flash);
        await AsyncStorage.removeItem(FLASH_KEY);
      }
    } catch {
      setError('Erreur de chargement des contacts.');
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  useFocusEffect(
    useCallback(() => {
      loadContacts();
    }, [loadContacts]),
  );

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timeoutId = setTimeout(() => {
      setToast('');
    }, 2200);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  const searchValue = search.trim().toLowerCase();
  const filteredContacts = contacts.filter(contact => {
    return (
      contact.name.toLowerCase().includes(searchValue) ||
      contact.phone.toLowerCase().includes(searchValue)
    );
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes contacts</Text>
      <Text style={styles.subtitle}>{filteredContacts.length} contact(s)</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Rechercher un contact"
        placeholderTextColor={theme.muted}
        style={styles.search}
      />
      <View style={styles.list}>
        {filteredContacts.map(contact => (
          <View key={contact.id} style={styles.contactItem}>
            <Contact
              name={contact.name}
              phone={contact.phone}
              onPress={() =>
                navigation.navigate('Details', {
                  id: contact.id,
                  name: contact.name,
                  phone: contact.phone,
                })
              }
            />
          </View>
        ))}
        {filteredContacts.length === 0 ? (
          <Text style={styles.empty}>Aucun contact</Text>
        ) : null}
      </View>
      <Button
        title="Aller a AddContact"
        onPress={() => navigation.navigate('AddContact')}
      />
      {toast ? <Text style={styles.toast}>{toast}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.text,
  },
  subtitle: {
    marginTop: 2,
    marginBottom: 12,
    color: theme.muted,
  },
  search: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: theme.card,
    marginBottom: 10,
    color: theme.text,
  },
  list: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 10,
    padding: 10,
    backgroundColor: theme.card,
  },
  contactItem: { marginBottom: 8 },
  empty: { textAlign: 'center', color: theme.muted },
  error: {
    color: theme.danger,
    marginBottom: 8,
  },
  toast: {
    marginTop: 12,
    textAlign: 'center',
    backgroundColor: theme.toast,
    color: '#fff',
    paddingVertical: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default HomeScreen;
