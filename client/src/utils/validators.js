// Validation utility functions

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  // At least 6 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{6,})/;
  return re.test(password);
};

export const validateName = (name) => {
  // At least 2 characters, only letters and spaces
  return name.length >= 2 && /^[a-zA-Z\s]+$/.test(name);
};

export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'Weak' };
  
  let score = 0;
  // Length check
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  // Uppercase check
  if (/[A-Z]/.test(password)) score++;
  // Lowercase check
  if (/[a-z]/.test(password)) score++;
  // Number check
  if (/\d/.test(password)) score++;
  // Special character check
  if (/[!@#$%^&*]/.test(password)) score++;

  const strength = {
    0: 'Very Weak',
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
    5: 'Very Strong',
    6: 'Excellent'
  };

  return {
    score,
    label: strength[Math.min(score, 6)]
  };
};

export const validateForm = (formData, formType = 'login') => {
  const errors = {};
  
  if (formType === 'register' || formType === 'login') {
    // Email validation
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long';
    }
  }

  if (formType === 'register') {
    // Name validation
    if (!formData.fullName) {
      errors.fullName = 'Full name is required';
    } else if (!validateName(formData.fullName)) {
      errors.fullName = 'Name should contain only letters and spaces (min 2 characters)';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
