import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ScrollView,
  Modal,
  Dimensions,
  Platform
} from 'react-native';
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';

const { width } = Dimensions.get('window');

const FILTERS = [
  { id: 'normal', name: 'Normal', filterStyle: {} },
  { id: 'mono', name: 'P&B', filterStyle: { backgroundColor: '#333', tintColor: '#fff' } },
  { id: 'vintage', name: 'Vintage', filterStyle: { opacity: 0.85 } },
  { id: 'cool', name: 'Frio', filterStyle: { tintColor: '#00f' } }
];

export default function App() {
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedImage, setCapturedImage] = useState(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('normal');
  const [errorMessage, setErrorMessage] = useState(null);
  const cameraRef = useRef(null);

  if (!permission) {
    return <View style={styles.center}><Text>Carregando permissões...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.textError}>Precisamos de acesso à câmera para continuar.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ skipProcessing: true });
        setCapturedImage(photo.uri);
        setPreviewVisible(true);
      } catch (error) {
        setErrorMessage('Falha ao capturar foto: ' + error.message);
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {errorMessage && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{errorMessage}</Text>
          <TouchableOpacity onPress={() => setErrorMessage(null)}>
            <Ionicons name="close-circle" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
            <Ionicons name="camera-reverse" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomBar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {FILTERS.map(f => (
              <TouchableOpacity
                key={f.id}
                style={[styles.filterBtn, selectedFilter === f.id && styles.filterBtnActive]}
                onPress={() => setSelectedFilter(f.id)}
              >
                <Text style={styles.filterText}>{f.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
            <View style={styles.captureBtnInner} />
          </TouchableOpacity>
        </View>
      </CameraView>

      <Modal visible={previewVisible} animationType="slide">
        <SafeAreaView style={styles.previewContainer}>
          {capturedImage && (
            <Image source={{ uri: capturedImage }} style={styles.previewImage} />
          )}
          <View style={styles.previewActions}>
            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={() => setPreviewVisible(false)}
            >
              <Text style={styles.buttonText}>Tirar Outra</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#111',
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
  },
  bottomBar: {
    paddingBottom: 30,
    alignItems: 'center',
  },
  iconButton: {
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 30,
  },
  filterScroll: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    marginHorizontal: 5,
  },
  filterBtnActive: {
    backgroundColor: '#fff',
  },
  filterText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureBtnInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#fff',
  },
  previewContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  previewImage: {
    width: width,
    height: width * 1.25,
    resizeMode: 'contain',
  },
  previewActions: {
    padding: 20,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonSecondary: {
    backgroundColor: '#555',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textError: {
    color: '#ff4444',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
  },
  errorBanner: {
    backgroundColor: '#ff4444',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  errorText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
