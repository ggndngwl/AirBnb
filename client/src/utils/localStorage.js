// ✅ Save item in localStorage
export const setItemsInLocalStorage = (key, value) => {
  if (!key) {
    console.error("Cannot store in localStorage: key is missing");
    return false;
  }

  try {
    const valueToStore =
      typeof value !== "string" ? JSON.stringify(value) : value;
    localStorage.setItem(key, valueToStore);
    return true;
  } catch (err) {
    console.error(`Error storing key "${key}" in localStorage:`, err);
    return false;
  }
};

// ✅ Get item from localStorage
export const getItemFromLocalStorage = (key, defaultValue = null) => {
  if (!key) {
    console.error("Cannot get value from localStorage: key is missing");
    return defaultValue;
  }

  try {
    const value = localStorage.getItem(key);
    if (!value) return defaultValue;

    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  } catch (err) {
    console.error(`Error reading key "${key}" from localStorage:`, err);
    return defaultValue;
  }
};

// ✅ Remove item from localStorage
export const removeItemFromLocalStorage = (key) => {
  if (!key) {
    console.error("Cannot remove item from localStorage: key is missing");
    return false;
  }

  try {
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    console.error(`Error removing key "${key}" from localStorage:`, err);
    return false;
  }
};