import AsyncStorage from '@react-native-async-storage/async-storage';

export const clearAllStorage = async () => {
  try {
    await AsyncStorage.clear();
    console.log('Storage cleared successfully');
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
};

export const getStorageKeys = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    console.log('Storage keys:', keys);
    return keys;
  } catch (error) {
    console.error('Error getting storage keys:', error);
    return [];
  }
};
