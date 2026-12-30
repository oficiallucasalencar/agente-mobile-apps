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
  const [flash, setFlash] = useState('off');
  const [permission, requestPermission] = useCameraPermissions();
  const [activeTab, setActiveTab] = useState('camera');
  const [selectedFilter, setSelectedFilter] = useState('normal');
  const [history, setHistory] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const dir = FileSystem.documentDirectory;
      if (!dir) return;
      const files = await FileSystem.readDirectoryAsync(dir);
      const imageFiles = files
        .filter((f) => f.endsWith('.jpg') || f.endsWith('.png'))
        .map((f) => dir + f);
      setHistory(imageFiles.reverse());
    } catch (e) {
      console.log('Erro ao carregar histórico:', e);
      setErrorMessage('Erro ao carregar histórico de fotos.');
    }
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Carregando permissões...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Ionicons name="camera-outline" size={80} color="#4CAF50" />
        <Text style={styles.permissionTitle}>Acesso à Câmera Necessário</Text>
        <Text style={styles.permissionText}>Precisamos da sua permissão para capturar fotos e usar os recursos profissionais.</Text>
        <TouchableOpacity style={styles.buttonPrimary} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        setErrorMessage(null);
        const photo = await cameraRef.current.takePictureAsync({
          skipProcessing: false,
        });
        if (photo && photo.uri) {
          const fileName = `photo_${Date.now()}.jpg`;
          const newUri = FileSystem.documentDirectory + fileName;
          await FileSystem.moveAsync({
            from: photo.uri,
            to: newUri,
          });
          setPreviewImage(newUri);
          setModalVisible(true);
          loadHistory();
        }
      } catch (e) {
        console.log('Erro ao tirar foto:', e);
        setErrorMessage('Falha ao capturar a foto. Tente novamente.');
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  const toggleFlash = () => {
    setFlash((current) => (current === 'off' ? 'on' : current === 'on' ? 'auto' : 'off'));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {errorMessage && (
        <View style={styles.errorBanner}>
          <Ionicons name="alert-circle" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.errorText}>{errorMessage}</Text>
          <TouchableOpacity onPress={() => setErrorMessage(null)}>
            <Ionicons name="close" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      )}
      
      <View style={styles.topBar}>
        <Text style={styles.logoText}>CAMERA PRO</Text>
        {activeTab === 'camera' && (
          <View style={styles.topControls}>
            <TouchableOpacity onPress={toggleFlash} style={styles.topButton}>
              <Ionicons
                name={flash === 'off' ? 'flash-off' : flash === 'on' ? 'flash' : 'flash-outline'}
                size={24}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleCameraFacing} style={styles.topButton}>
              <Ionicons name="camera-reverse" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.content}>
        {activeTab === 'camera' && (
          <View style={styles.cameraContainer}>
            <CameraView
              style={styles.camera}
              facing={facing}
              flash={flash}
              ref={cameraRef}
            >
              <View style={styles.filterOverlay}>
                {selectedFilter === 'mono' && <View style={[styles.filterLayer, { backgroundColor: 'rgba(0,0,0,0.3)' }]} />}
                {selectedFilter === 'vintage' && <View style={[styles.filterLayer, { backgroundColor: 'rgba(120,80,20,0.2)' }]} />}
                {selectedFilter === 'cool' && <View style={[styles.filterLayer, { backgroundColor: 'rgba(0,50,150,0.15)' }]} />}
              </View>

              <View style={styles.presetBar}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {FILTERS.map((f) => (
                    <TouchableOpacity
                      key={f.id}
                      style={[
                        styles.presetChip,
                        selectedFilter === f.id && styles.presetChipActive,
                      ]}
                      onPress={() => setSelectedFilter(f.id)}
                    >
                      <Text style={[styles.presetText, selectedFilter === f.id && styles.presetTextActive]}>
                        {f.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.captureContainer}>
                <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                  <View style={styles.captureInner} />
                </TouchableOpacity>
              </View>
            </CameraView>
          </View>
        )}

        {activeTab === 'gallery' && (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Histórico e Galeria ({history.length})</Text>
            {history.length === 0 ? (
              <View style={styles.center}>
                <Ionicons name="images-outline" size={60} color="#666" />
                <Text style={styles.textMuted}>Nenhuma foto capturada ainda.</Text>
              </View>
            ) : (
              <ScrollView contentContainerStyle={styles.galleryGrid}>
                {history.map((uri, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      setPreviewImage(uri);
                      setModalVisible(true);
                    }}
                  >
                    <Image source={{ uri }} style={styles.galleryImage} />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        )}

        {activeTab === 'diagnostics' && (
          <ScrollView style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Diagnóstico do Sistema</Text>
            <View style={styles.diagCard}>
              <Text style={styles.diagLabel}>Plataforma:</Text>
              <Text style={styles.diagValue}>{Platform.OS} ({Platform.Version})</Text>
            </View>
            <View style={styles.diagCard}>
              <Text style={styles.diagLabel}>Câmera Pronta:</Text>
              <Text style={styles.diagValue}>{permission?.granted ? 'Sim' : 'Não'}</Text>
            </View>
            <View style={styles.diagCard}>
              <Text style={styles.diagLabel}>Orientação:</Text>
              <Text style={styles.diagValue}>Retrato (Portrait)</Text>
            </View>
            <View style={styles.diagCard}>
              <Text style={styles.diagLabel}>Diretório Local:</Text>
              <Text style={styles.diagValue} numberOfLines={2}>{FileSystem.documentDirectory}</Text>
            </View>
            <View style={styles.diagCard}>
              <Text style={styles.diagLabel}>Fotos Armazenadas:</Text>
              <Text style={styles.diagValue}>{history.length} arquivos</Text>
            </View>
          </ScrollView>
        )}
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'gallery' && styles.navItemActive]}
          onPress={() => setActiveTab('gallery')}
        >
          <Ionicons
            name={activeTab === 'gallery' ? 'images' : 'images-outline'}
            size={24}
            color={activeTab === 'gallery' ? '#4CAF50' : '#888'}
          />
          <Text style={[styles.navText, activeTab === 'gallery' && styles.navTextActive]}>Galeria</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'camera' && styles.navItemActive]}
          onPress={() => setActiveTab('camera')}
        >
          <Ionicons
            name={activeTab === 'camera' ? 'camera' : 'camera-outline'}
            size={28}
            color={activeTab === 'camera' ? '#4CAF50' : '#888'}
          />
          <Text style={[styles.navText, activeTab === 'camera' && styles.navTextActive]}>Câmera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'diagnostics' && styles.navItemActive]}
          onPress={() => setActiveTab('diagnostics')}
        >
          <Ionicons
            name={activeTab === 'diagnostics' ? 'pulse' : 'pulse-outline'}
            size={24}
            color={activeTab === 'diagnostics' ? '#4CAF50' : '#888'}
          />
          <Text style={[styles.navText, activeTab === 'diagnostics' && styles.navTextActive]}>Diagnóstico</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Visualizar Foto</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
          {previewImage && (
            <Image source={{ uri: previewImage }} style={styles.modalImage} resizeMode="contain" />
          )}
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={async () => {
                try {
                  if (previewImage) {
                    await FileSystem.deleteAsync(previewImage);
                  }
                  setModalVisible(false);
                  loadHistory();
                } catch (e) {
                  console.log('Erro ao apagar:', e);
                  setErrorMessage('Erro ao excluir a foto.');
                }
              }}
            >
              <Ionicons name="trash-outline" size={20} color="#ff5252" />
              <Text style={styles.modalButtonTextDelete}>Excluir</Text>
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
    backgroundColor: '#121212',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
    padding: 20,
  },
  errorBanner: {
    flexDirection: 'row',
    backgroundColor: '#ff5252',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  errorText: {
    color: '#fff',
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  topBar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: '#1e1e1e',
    borderBottomWidth: 1,
    borderBottomColor: '#2c2c2c',
  },
  logoText: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  topControls: {
    flexDirection: 'row',
  },
  topButton: {
    marginLeft: 20,
    padding: 5,
  },
  content: {
    flex: 1,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  filterOverlay: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
  },
  filterLayer: {
    flex: 1,
  },
  presetBar: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    height: 50,
    paddingHorizontal: 15,
  },
  presetChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#444',
    justifyContent: 'center',
  },
  presetChipActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  presetText: {
    color: '#bbb',
    fontSize: 14,
    fontWeight: '600',
  },
  presetTextActive: {
    color: '#fff',
  },
  captureContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  captureInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#fff',
  },
  tabContent: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  textMuted: {
    color: '#888',
    marginTop: 10,
    fontSize: 16,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  galleryImage: {
    width: (width - 50) / 3,
    height: (width - 50) / 3,
    borderRadius: 8,
    marginBottom: 10,
  },
  diagCard: {
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2c2c2c',
  },
  diagLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  diagValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomNav: {
    height: 65,
    flexDirection: 'row',
    backgroundColor: '#1e1e1e',
    borderTopWidth: 1,
    borderTopColor: '#2c2c2c',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navItemActive: {},
  navText: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },
  navTextActive: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  permissionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  permissionText: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  buttonPrimary: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  modalImage: {
    flex: 1,
    width: '100%',
  },
  modalFooter: {
    padding: 20,
    alignItems: 'center',
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ff5252',
  },
  modalButtonTextDelete: {
    color: '#ff5252',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});
