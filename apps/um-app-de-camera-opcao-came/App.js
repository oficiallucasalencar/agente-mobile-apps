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
  const [selectedFilter, setSelectedFilter] = useState('normal');
  const [previewVisible, setPreviewVisible] = useState(false);
  const cameraRef = useRef(null);

  if (!permission) {
    return <View style={styles.centerContainer}><Text>Carregando permissões...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Precisamos de acesso à câmera para continuar.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ skipProcessing: false });
        if (photo && photo.uri) {
          setCapturedImage(photo.uri);
          setPreviewVisible(true);
        }
      } catch (error) {
        console.error('Erro ao tirar foto:', error);
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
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
            <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      </CameraView>

      <Modal visible={previewVisible} animationType="slide">
        <View style={styles.previewContainer}>
          {capturedImage && (
            <Image source={{ uri: capturedImage }} style={styles.previewImage} />
          )}
          <View style={styles.previewActions}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => setPreviewVisible(false)}
            >
              <Text style={styles.buttonText}>Descartar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                alert('Foto salva com sucesso!');
                setPreviewVisible(false);
              }}
            >
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#111'
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between'
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20
  },
  bottomBar: {
    paddingBottom: 30,
    alignItems: 'center'
  },
  iconButton: {
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 30
  },
  filterScroll: {
    marginBottom: 20,
    maxHeight: 50
  },
  filterBtn: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    marginHorizontal: 5,
    justifyContent: 'center'
  },
  filterBtnActive: {
    backgroundColor: '#007AFF'
  },
  filterText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14
  },
  captureBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  captureInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#fff'
  },
  previewContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItem: 'center'
  },
  previewImage: {
    width: width,
    height: width * 1.33,
    resizeMode: 'contain'
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    width: '100%'
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center'
  },
  cancelButton: {
    backgroundColor: '#FF3B30'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  errorText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20
  }
});
