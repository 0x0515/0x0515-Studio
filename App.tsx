import React, { useState } from 'react';
import { Alert, StatusBar, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import HomeScreen from './src/HomeScreen';
import EditorScreen, { SelectedImage } from './src/EditorScreen';
import { colors } from './src/theme';

function isImageFile(name?: string | null, mimeType?: string | null) {
  if (mimeType?.startsWith('image/')) return true;
  return !!name && /\.(png|jpe?g|webp|heic|heif|tiff?|bmp)$/i.test(name);
}

function AppContent() {
  const [image, setImage] = useState<SelectedImage | null>(null);
  const [busy, setBusy] = useState(false);

  const openEditor = (asset: ImagePicker.ImagePickerAsset | { uri: string; name?: string | null; width?: number; height?: number }) => {
    const fileName = 'name' in asset ? asset.name : asset.fileName;
    setImage({ uri: asset.uri, name: fileName || 'Untitled image', width: asset.width, height: asset.height });
  };

  const choosePhoto = async () => {
    try {
      setBusy(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 1,
      });
      if (!result.canceled && result.assets[0]) openEditor(result.assets[0]);
    } catch (error) {
      Alert.alert('Could not open photos', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const browseFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: ['image/*'], copyToCacheDirectory: true, multiple: false });
      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        if (isImageFile(asset.name, asset.mimeType)) openEditor({ uri: asset.uri, name: asset.name });
        else Alert.alert('Unsupported file', 'Please choose an image file.');
      }
    } catch (error) {
      Alert.alert('Could not open files', error instanceof Error ? error.message : 'Please try again.');
    }
  };

  const importProject = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: ['*/*'], copyToCacheDirectory: true, multiple: false });
      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];
        const validProject = /\.(luma|json)$/i.test(file.name);
        if (validProject) {
          Alert.alert('Project selected', `${file.name}\n\nThe project import interface is ready. Restoring saved edits will be connected when the local project format and SQLite layer are implemented.`);
        } else {
          Alert.alert('Project format', 'For now, choose a .luma or .json project file. You can still open regular photos from Photo library or Files.');
        }
      }
    } catch (error) {
      Alert.alert('Could not import project', error instanceof Error ? error.message : 'Please try again.');
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Camera permission needed', 'Allow camera access in system settings to take a photo.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 1 });
      if (!result.canceled && result.assets[0]) openEditor(result.assets[0]);
    } catch (error) {
      Alert.alert('Could not open camera', error instanceof Error ? error.message : 'Please try again.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={{ flex: 1 }}>
        {image ? <EditorScreen image={image} onBack={() => setImage(null)} /> : <HomeScreen onChoosePhoto={choosePhoto} onBrowseFiles={browseFiles} onImportProject={importProject} onTakePhoto={takePhoto} busy={busy} />}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><AppContent /></SafeAreaProvider>;
}
