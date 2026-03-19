import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import styles from '../../css/style';

export default function Contato() {
  return (
    <View style={styles.container}>
      <Text>contato</Text>
      <StatusBar style="auto" />
    </View>
  );
}
