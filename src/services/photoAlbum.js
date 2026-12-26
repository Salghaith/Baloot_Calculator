import * as MediaLibrary from "expo-media-library";

/** Saves a photo to the device's album and returns whether it was saved. */
export const saveToAlbum = async (photoUri) => {
  try {
    const canOnlyAddPhotos = true;
    const { granted } =
      await MediaLibrary.requestPermissionsAsync(canOnlyAddPhotos);
    if (!granted) return false;

    await MediaLibrary.saveToLibraryAsync(photoUri);
    return true;
  } catch (error) {
    console.log("Error saving photo:", error);
    return false;
  }
};
