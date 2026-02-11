import React from 'react';
import { Pressable, Text, View } from 'react-native';

type ContactProps = {
  name: string;
  phone: string;
  onPress: () => void;
};

function Contact({ name, phone, onPress }: ContactProps) {
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Pressable
      onPress={onPress}
      style={{
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 10,
        padding: 12,
        marginBottom: 2,
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: '#0b7285',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 10,
          }}>
          <Text style={{ color: 'white', fontWeight: '700' }}>{initials}</Text>
        </View>
        <View>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#0f172a' }}>
            {name}
          </Text>
          <Text style={{ marginTop: 4, color: '#334155' }}>{phone}</Text>
        </View>
      </View>
      <Text style={{ color: '#64748b', fontSize: 18 }}>{'>'}</Text>
    </Pressable>
  );
}

export default Contact;
