import React, { useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ContactItem, RootStackParamList } from './HomeScreen';
import { theme } from './theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;
const CONTACTS_KEY = 'contacts';
const FLASH_KEY = 'flash_message';

function DetailsScreen({ route, navigation }: Props) {
  const { id, name, phone } = route.params;
  const [fontSize, setFontSize] = useState(17);

  const valueStyle = useMemo(
    () => [styles.value, { fontSize }],
    [fontSize],
  );

  const handleDelete = async () => {
    try {
      const saved = await AsyncStorage.getItem(CONTACTS_KEY);
      const contacts: ContactItem[] = saved ? (JSON.parse(saved) as ContactItem[]) : [];
      const updatedContacts = contacts.filter(contact => contact.id !== id);
      await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
      await AsyncStorage.setItem(FLASH_KEY, 'Contact supprime');
      navigation.popToTop();
    } catch {
      Alert.alert('Erreur', 'Suppression impossible.');
    }
  };

  const confirmDelete = () => {
    Alert.alert('Confirmation', 'Supprimer ce contact ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => { handleDelete(); } },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details</Text>
      <View style={styles.infoBox}>
        <Text style={styles.label}>Nom</Text>
        <Text style={valueStyle}>{name}</Text>
        <Text style={styles.label}>Telephone</Text>
        <Text style={valueStyle}>{phone}</Text>
      </View>
      <View style={styles.fontActions}>
        <Button
          title="-"
          onPress={() => setFontSize(current => Math.max(14, current - 1))}
        />
        <Button
          title="+"
          onPress={() => setFontSize(current => Math.min(30, current + 1))}
        />
      </View>
      <View style={styles.actions}>
        <Button title="Supprimer" onPress={confirmDelete} />
        <Button title="Retour Home" onPress={() => navigation.popToTop()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    color: theme.text,
  },
  infoBox: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 10,
    padding: 12,
    backgroundColor: theme.card,
    marginBottom: 14,
  },
  label: {
    color: theme.muted,
    fontSize: 13,
    marginTop: 6,
  },
  value: {
    fontSize: 17,
    fontWeight: '600',
    color: theme.text,
  },
  fontActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  actions: {
    gap: 10,
  },
});

export default DetailsScreen;
