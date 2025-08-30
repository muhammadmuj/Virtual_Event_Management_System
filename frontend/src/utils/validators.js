// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  return '';
};

// Password validation
export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters long';
  if (!/(?=.*[a-z])/.test(password)) return 'Password must contain at least one lowercase letter';
  if (!/(?=.*[A-Z])/.test(password)) return 'Password must contain at least one uppercase letter';
  if (!/(?=.*\d)/.test(password)) return 'Password must contain at least one number';
  return '';
};

// Confirm password validation
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return '';
};

// Name validation
export const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.length < 2) return 'Name must be at least 2 characters long';
  if (name.length > 50) return 'Name must be less than 50 characters';
  return '';
};

// Phone validation
export const validatePhone = (phone) => {
  const phoneRegex = /^\+?[1-9][\d]{0,15}$/;
  if (!phone) return 'Phone number is required';
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) return 'Please enter a valid phone number';
  return '';
};

// Event title validation
export const validateEventTitle = (title) => {
  if (!title) return 'Event title is required';
  if (title.length < 3) return 'Event title must be at least 3 characters long';
  if (title.length > 100) return 'Event title must be less than 100 characters';
  return '';
};

// Event description validation
export const validateEventDescription = (description) => {
  if (!description) return 'Event description is required';
  if (description.length < 10) return 'Event description must be at least 10 characters long';
  if (description.length > 1000) return 'Event description must be less than 1000 characters';
  return '';
};

// Event date validation
export const validateEventDate = (date) => {
  if (!date) return 'Event date is required';
  
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) return 'Event date cannot be in the past';
  return '';
};

// Event time validation
export const validateEventTime = (time) => {
  if (!time) return 'Event time is required';
  
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) return 'Please enter a valid time (HH:MM)';
  return '';
};

// Event location validation
export const validateEventLocation = (location) => {
  if (!location) return 'Event location is required';
  if (location.length < 3) return 'Event location must be at least 3 characters long';
  if (location.length > 200) return 'Event location must be less than 200 characters';
  return '';
};

// File validation
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 10 * 1024 * 1024, // 10MB
    allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  } = options;

  if (!file) return 'File is required';

  if (file.size > maxSize) {
    return `File size must be less than ${formatFileSize(maxSize)}`;
  }

  if (!allowedTypes.includes(file.type)) {
    return `File type must be one of: ${allowedTypes.join(', ')}`;
  }

  return '';
};

// URL validation
export const validateUrl = (url) => {
  if (!url) return 'URL is required';
  
  try {
    new URL(url);
  } catch {
    return 'Please enter a valid URL';
  }
  
  return '';
};

// Required field validation
export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return '';
};

// Minimum length validation
export const validateMinLength = (value, minLength, fieldName) => {
  if (!value || value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`;
  }
  return '';
};

// Maximum length validation
export const validateMaxLength = (value, maxLength, fieldName) => {
  if (value && value.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters`;
  }
  return '';
};

// Number validation
export const validateNumber = (value, fieldName) => {
  if (!value) return `${fieldName} is required`;
  if (isNaN(value) || value < 0) return `${fieldName} must be a positive number`;
  return '';
};

// Range validation
export const validateRange = (value, min, max, fieldName) => {
  const numValue = Number(value);
  if (isNaN(numValue)) return `${fieldName} must be a number`;
  if (numValue < min || numValue > max) {
    return `${fieldName} must be between ${min} and ${max}`;
  }
  return '';
};

// Form validation helper
export const validateForm = (values, validations) => {
  const errors = {};
  
  Object.keys(validations).forEach(field => {
    const value = values[field];
    const validation = validations[field];
    
    if (typeof validation === 'function') {
      const error = validation(value);
      if (error) errors[field] = error;
    } else if (typeof validation === 'object') {
      // Multiple validations for a field
      for (const validator of Object.values(validation)) {
        const error = validator(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    }
  });
  
  return errors;
};

// Helper function to format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}; 