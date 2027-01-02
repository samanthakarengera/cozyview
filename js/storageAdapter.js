let storageUnavailable = false;

export function getLocalStorage() {
  try {
    return window.localStorage;
  } catch {
    storageUnavailable = true;
    return null;
  }
}

export function createStorageAdapter(localStorage) {
  return {
    getItem(key) {
      try {
        return localStorage.getItem(key);
      } catch (error) {
        storageUnavailable = true;
        throw error;
      }
    },
    setItem(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        storageUnavailable = true;
        throw error;
      }
    },
  };
}

export function isStorageUnavailable() {
  return storageUnavailable;
}
