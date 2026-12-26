import * as ImagePicker from "expo-image-picker";
import { useRef, useState } from "react";

import { useSettings } from "../context/SettingsContext";
import { saveToAlbum } from "../services/photoAlbum";
import {
  showCameraDenied,
  showCameraError,
  showSavePhotoError,
} from "../utils/dialogs";

/** Holds the one photo shown during a game; a new photo replaces the old one. */
const useGamePhoto = () => {
  const { settings } = useSettings();
  const [photoUri, setPhotoUri] = useState(null);
  const isCameraOpen = useRef(false);

  const openCamera = async () => {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) {
      showCameraDenied();
      return;
    }

    const result = await ImagePicker.launchCameraAsync({ quality: 0.9 });
    if (result.canceled) return;

    const { uri } = result.assets[0];
    setPhotoUri(uri);

    if (settings.savePhotos && !(await saveToAlbum(uri))) {
      showSavePhotoError();
    }
  };

  const takePhoto = async () => {
    // Ignore repeated taps while the camera is opening.
    if (isCameraOpen.current) return;

    isCameraOpen.current = true;
    try {
      await openCamera();
    } catch (error) {
      console.log("Error opening camera:", error);
      showCameraError();
    } finally {
      isCameraOpen.current = false;
    }
  };

  const removePhoto = () => setPhotoUri(null);

  return { photoUri, takePhoto, removePhoto };
};

export default useGamePhoto;
