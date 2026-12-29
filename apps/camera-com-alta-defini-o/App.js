import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Alert, Image } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [libraryPermission, requestLibraryPermission] = MediaLibrary.usePermissions();
  const [facing, setFacing] = useState('back');
  const [flash, setFlash] = useState('off');
  const [photoUri, setPhotoUri] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    if (!libraryPermission || libraryPermission.status !== 'granted') {
      requestLibraryPermission();
    }
  }, [libraryPermission]);

  if (!cameraPermission) {
    return <View style={styles.center}><Text style={styles.text}>Carregando permissões...</Text></View>;
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Precisamos de acesso à câmera para continuar.</Text>
        <TouchableOpacity style={styles.button} onPress={requestCameraPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const options = { quality: 1, skipProcessing: false };
        const photo = await cameraRef.current.takePictureAsync(options);
        setPhotoUri(photo.uri);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível capturar a foto.');
      }
    }
  };

  const savePhoto = async () => {
    if (photoUri) {
      try {
        await MediaLibrary.saveToLibraryAsync(photoUri);
        Alert.alert('Sucesso!', 'Foto salva na galeria em alta definição!');
        setPhotoUri(null);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível salvar a foto.');
      }
    }
  };

  if (photoUri) {
    return (
      <SafeAreaView style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.previewImage} />
        <View style={styles.previewActions}>
          <TouchableOpacity style={[styles.actionButton, styles.retakeButton]} onPress={() => setPhotoUri(null)}>
            <Text style={styles.buttonText}>Tirar Outra</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.saveButton]} onPress={savePhoto}>
            <Text style={styles.buttonText}>Salvar Foto</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} flash={flash} ref={cameraRef}>
        <SafeAreaView style={styles.overlay}>
          <View style={styles.topBar}>
            <TouchableOpacity 
              style={styles.iconButton} 
              onPress={() => setFlash(flash === 'off' ? 'on' : 'off')}
            >
              <Text style={styles.iconText}>Flash: {flash.toUpperCase()}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconButton} 
              onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
            >
              <Text style={styles.iconText}>🔄 Girar</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </CameraView>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000', padding: 20 },
  text: { color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 20 },
  button: { backgroundColor: '#007AFF', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  camera: { flex: 1 },
  overlay: { flex: 1, justifyContent: 'space-between', padding: 20 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  iconButton: { backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  iconText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  bottomBar: { alignItems: 'center', marginBottom: 20 },
  captureButton: { width: 80, height: 80, borderRadius: 40, borderWidth: 4, borderColor: '#fff', justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' },
  captureInner: { width: 66, height: 66, borderRadius: 33, backgroundColor: '#fff' },
  previewImage: { flex: 1, width: '100%', resizeMode: 'contain' },
  previewActions: { flexDirection: 'row', justifyContent: 'space-around', padding: 20, backgroundColor: '#000' },
  actionButton: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 8 },
  retakeButton: { backgroundColor: '#FF3B30' },
  saveButton: { backgroundColor: '#34C759' }
});
