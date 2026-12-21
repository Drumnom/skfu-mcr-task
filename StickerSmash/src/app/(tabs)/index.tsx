import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

import Button from '@/components/button';
import ImageViewer from '@/components/image-viewer';

const placeholder = require('@/assets/images/background-image.png');

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = useState<string>();

  async function pickImageAsync() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
      if (result.canceled) return;
      setSelectedImage(result.assets[0].uri);
    } catch {
      alert('Не удалось открыть фото. Проверьте доступ к галерее и попробуйте ещё раз.');
    }
  }

  return (
    <SafeAreaView style={styles.page} edges={['left', 'right', 'top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.editor}>
          <ImageViewer imgSource={placeholder} selectedImage={selectedImage} />
          <View style={styles.actions}>
            <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
            <Button label="Use this photo" onPress={() => alert('Фото выбрано.')} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#25292e' },
  content: {
    flexGrow: 1, alignItems: 'center', justifyContent: 'center',
    paddingTop: Platform.OS === 'web' ? 92 : 20,
    paddingHorizontal: 16, paddingBottom: 28,
  },
  editor: { width: '100%', maxWidth: 320, gap: 32 },
  actions: { gap: 8, alignItems: 'center' },
});
