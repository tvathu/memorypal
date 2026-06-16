// src/app/(patient)/camera.tsx
import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import { Brand, Radius, Shadow } from '@/constants/theme';

export default function CameraScreen() {
  const cameraRef = useRef<Camera>(null);
  const [permission, requestPermission] = Camera.useCameraPermissions();

  useEffect(() => {
    requestPermission();
  }, []);

  const takePicture = async () => {
    if (permission?.granted) {
      // In a real app we would capture the photo; here we just simulate success
      Alert.alert('Person identified');
    } else {
      Alert.alert('Camera permission not granted');
    }
  };

  return (
    <View style={styles.container} testID="camera-screen">
      <Camera
        ref={cameraRef}
        style={styles.camera}
        type={CameraType.back}
        testID="camera-preview"
      />
      <Pressable style={styles.captureButton} onPress={takePicture}>
        <Text style={styles.captureText}>Capture</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9F9',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  camera: {
    width: '90%',
    height: 300,
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  captureButton: {
    backgroundColor: Brand.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: Radius.md,
    ...Shadow.card,
  },
  captureText: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
