import React, { useCallback, useEffect, useRef, useState } from 'react';
import RegisterCredentials from './Register/RegisterCredentials';
import AccountType from './Register/AccountType';
import KYC from './Register/KYC';
import KYB from './Register/KYB';
import SuccessMessage from './Register/SuccessMessage';

const allowedProfileTypes = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png'
];

const MAX_COMPANY_PROFILE_SIZE_MB = 10;

const countryDialCodes = [
  { code: 'PK', dialCode: '+92', label: 'Pakistan' },
  { code: 'AE', dialCode: '+971', label: 'United Arab Emirates' },
  { code: 'SA', dialCode: '+966', label: 'Saudi Arabia' },
  { code: 'US', dialCode: '+1', label: 'United States' },
  { code: 'GB', dialCode: '+44', label: 'United Kingdom' },
  { code: 'CA', dialCode: '+1', label: 'Canada' },
  { code: 'AU', dialCode: '+61', label: 'Australia' },
  { code: 'CN', dialCode: '+86', label: 'China' },
  { code: 'DE', dialCode: '+49', label: 'Germany' },
  { code: 'FR', dialCode: '+33', label: 'France' },
  { code: 'IN', dialCode: '+91', label: 'India' }
];

const getPosition = () =>
  new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !navigator?.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15000
    });
  });

const fetchLocationDetails = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
    );

    if (!response.ok) throw new Error('Unable to fetch location details');
    const data = await response.json();
    const address = data?.address || {};

    return {
      label: data?.display_name || '',
      city: address.city || address.town || address.village || '',
      state: address.state || address.region || '',
      country: address.country || '',
      countryCode: address.country_code?.toUpperCase() || ''
    };
  } catch {
    return {
      label: '',
      city: '',
      state: '',
      country: '',
      countryCode: ''
    };
  }
};

const formatLocationLabel = (city, state, country, fallback) => {
  const parts = [city, state, country].filter(Boolean);
  return parts.length ? parts.join(', ') : fallback;
};

const validatePhoneNumber = (value = '') => {
  const digits = value.replace(/\D/g, '');
  if (!digits) return 'Business contact number is required';
  if (digits.length < 6) return 'Enter a valid contact number';
  return '';
};

const Register = () => {
  const [currentSection, setCurrentSection] = useState('register');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [kycData, setKycData] = useState({
    fullName: '',
    cnicNumber: '',
    location: '',
    city: '',
    state: '',
    country: '',
    coordinates: null,
    cnicFront: null,
    cnicBack: null
  });

  const [kybData, setKybData] = useState({
    businessName: '',
    businessType: '',
    businessCategory: '',
    registrationNumber: '',
    businessAddress: '',
    businessCity: '',
    businessState: '',
    businessCountry: '',
    businessCoords: null,
    businessEmail: '',
    businessContactCountry: 'PK',
    businessContactNumber: '',
    companyProfileDoc: null,
    taxNumber: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [locationStatus, setLocationStatus] = useState({ kyc: '', kyb: '' });
  const [locationLoading, setLocationLoading] = useState({ kyc: false, kyb: false });
  const [locationError, setLocationError] = useState({ kyc: '', kyb: '' });
  const [locationAttempted, setLocationAttempted] = useState({ kyc: false, kyb: false });
  const [companyProfilePreview, setCompanyProfilePreview] = useState('');
  const videoRef = useRef(null);
  const [faceVerification, setFaceVerification] = useState({
    stream: null,
    hasCaptured: false,
    snapshot: '',
    error: ''
  });

  const validateEmail = (value) => {
    if (!value) return 'Email is required';
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) ? '' : 'Invalid email address';
  };

  const validatePassword = (value) => {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Passwords must be at least 6 characters.';
    return '';
  };

  const validateRegisterStep = () => {
    const emailErr = validateEmail(formData.email);
    const passErr = validatePassword(formData.password);
    const confirmErr = formData.confirmPassword === formData.password ? '' : 'Passwords do not match';
    const newErrors = { email: emailErr, password: passErr, confirmPassword: confirmErr };
    setErrors(newErrors);
    return !emailErr && !passErr && !confirmErr;
  };

  const validateKycStep1 = () => {
    const e = {};
    if (!kycData.fullName) e.fullName = 'Full name is required';
    if (!kycData.cnicNumber) e.cnicNumber = 'CNIC number is required';
    if (!kycData.location) e.location = 'Location is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateKycStep2 = () => {
    const e = {};
    if (!kycData.cnicFront) e.cnicFront = 'CNIC front side is required';
    if (!kycData.cnicBack) e.cnicBack = 'CNIC back side is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateKybStep1 = () => {
    const e = {};
    if (!kybData.businessName) e.businessName = 'Business name is required';
    if (!kybData.businessType) e.businessType = 'Business type is required';
    if (!kybData.businessCategory) e.businessCategory = 'Business category is required';
    if (!kybData.registrationNumber) e.registrationNumber = 'Registration number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateKybStep2 = () => {
    const e = {};
    if (!kybData.businessAddress) e.businessAddress = 'Business address is required';
    const emailErr = validateEmail(kybData.businessEmail);
    if (emailErr) e.businessEmail = emailErr;
    const phoneErr = validatePhoneNumber(kybData.businessContactNumber);
    if (phoneErr) e.businessContactNumber = phoneErr;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateKybStep3 = () => {
    if (!kybData.companyProfileDoc) {
      setErrors(prev => ({ ...prev, companyProfileDoc: 'Company profile document is required' }));
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleKycChange = (e) => {
    const { name, value } = e.target;
    setKycData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleKybChange = (e) => {
    const { name, value } = e.target;
    setKybData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateRegisterStep()) return;
    setCurrentSection('type');
  };

  const handleGoogleRegister = () => {
    alert('Google registration would be implemented here.');
  };

  const handleFileUpload = (e, field, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === 'kyc') {
      setKycData(prev => ({ ...prev, [field]: file }));
    } else {
      if (field === 'companyProfileDoc') {
        if (!allowedProfileTypes.includes(file.type)) {
          setErrors(prev => ({ ...prev, [field]: 'Upload PDF, DOC, DOCX, JPG, or PNG only' }));
          return;
        }
        if (file.size > MAX_COMPANY_PROFILE_SIZE_MB * 1024 * 1024) {
          setErrors(prev => ({ ...prev, [field]: 'File must be under 10MB' }));
          return;
        }
        setCompanyProfilePreview(prev => {
          if (prev) URL.revokeObjectURL(prev);
          return file.type.startsWith('image/') ? URL.createObjectURL(file) : '';
        });
      }
      setKybData(prev => ({ ...prev, [field]: file }));
    }
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const nextStep = () => {
    if (currentSection === 'kyc') {
      if (currentStep === 1 && !validateKycStep1()) return;
      if (currentStep === 2 && !validateKycStep2()) return;
    } else if (currentSection === 'kyb') {
      if (currentStep === 1 && !validateKybStep1()) return;
      if (currentStep === 2 && !validateKybStep2()) return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
    setErrors({});
  };

  const completeVerification = () => {
    if (currentSection === 'kyc') {
      if (!faceVerification.hasCaptured) {
        setFaceVerification(prev => ({ ...prev, error: 'Please capture your face to continue' }));
        return;
      }
      stopCamera();
    }

    if (currentSection === 'kyb') {
      if (!validateKybStep3()) {
        setCurrentStep(3);
        return;
      }
    }

    setCurrentSection('success');
  };

  const requestRealtimeLocation = useCallback(
    async (target) => {
      setLocationAttempted(prev => ({ ...prev, [target]: true }));
      setLocationLoading(prev => ({ ...prev, [target]: true }));
      setLocationError(prev => ({ ...prev, [target]: '' }));
      setLocationStatus(prev => ({ ...prev, [target]: 'Capturing your current location...' }));

      try {
        const position = await getPosition();
        const { latitude, longitude } = position.coords;
        const details = await fetchLocationDetails(latitude, longitude);
        const fallbackLabel = `Lat ${latitude.toFixed(4)}, Lon ${longitude.toFixed(4)}`;
        const label = details.label || formatLocationLabel(details.city, details.state, details.country, fallbackLabel);

        if (target === 'kyc') {
          setKycData(prev => ({
            ...prev,
            location: label,
            city: details.city || prev.city,
            state: details.state || prev.state,
            country: details.country || prev.country,
            coordinates: { latitude, longitude }
          }));
        } else {
          setKybData(prev => ({
            ...prev,
            businessAddress: label,
            businessCity: details.city || prev.businessCity,
            businessState: details.state || prev.businessState,
            businessCountry: details.country || prev.businessCountry,
            businessCoords: { latitude, longitude },
            businessContactCountry: details.countryCode
              ? countryDialCodes.find(option => option.code === details.countryCode)?.code || prev.businessContactCountry
              : prev.businessContactCountry
          }));
        }
        setLocationStatus(prev => ({ ...prev, [target]: 'Location captured automatically.' }));
      } catch (error) {
        const denied =
          error?.code === 1 ||
          (typeof error?.message === 'string' && error.message.toLowerCase().includes('denied'));
        setLocationError(prev => ({
          ...prev,
          [target]: denied
            ? 'Please allow location access to autofill this field.'
            : 'Unable to fetch location. Please try again.'
        }));
        setLocationStatus(prev => ({ ...prev, [target]: '' }));
      } finally {
        setLocationLoading(prev => ({ ...prev, [target]: false }));
      }
    },
    [countryDialCodes]
  );

  const stopCamera = useCallback(() => {
    setFaceVerification(prev => {
      prev.stream?.getTracks()?.forEach(track => track.stop());
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      return { ...prev, stream: null };
    });
  }, [videoRef]);

  const startCamera = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setFaceVerification(prev => ({
        ...prev,
        error: 'Camera is not supported in this browser.'
      }));
      return;
    }
    stopCamera();
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setFaceVerification(prev => ({
        ...prev,
        stream,
        hasCaptured: false,
        snapshot: '',
        error: ''
      }));
    } catch {
      setFaceVerification(prev => ({
        ...prev,
        error: 'Camera access denied. Please allow camera permission to continue.'
      }));
    }
  };

  const captureFace = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const snapshot = canvas.toDataURL('image/png');
    setFaceVerification(prev => ({ ...prev, snapshot, hasCaptured: true, error: '' }));
  };

  useEffect(() => {
    if (currentSection === 'kyc' && currentStep === 1 && !kycData.location && !locationAttempted.kyc) {
      requestRealtimeLocation('kyc');
    }
  }, [currentSection, currentStep, kycData.location, locationAttempted.kyc, requestRealtimeLocation]);

  useEffect(() => {
    if (currentSection === 'kyb' && currentStep === 2 && !kybData.businessAddress && !locationAttempted.kyb) {
      requestRealtimeLocation('kyb');
    }
  }, [currentSection, currentStep, kybData.businessAddress, locationAttempted.kyb, requestRealtimeLocation]);

  useEffect(() => () => stopCamera(), [stopCamera]);

  useEffect(
    () => () => {
      if (companyProfilePreview) {
        URL.revokeObjectURL(companyProfilePreview);
      }
    },
    [companyProfilePreview]
  );

  useEffect(() => {
    if (!(currentSection === 'kyc' && currentStep === 3)) {
      stopCamera();
      setFaceVerification(prev => ({ ...prev, hasCaptured: false, snapshot: '', error: '' }));
    }
  }, [currentSection, currentStep, stopCamera]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 lg:p-6">
        {/* Register Section */}
        {currentSection === 'register' && (
          <RegisterCredentials
            formData={formData}
            errors={errors}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            setShowPassword={setShowPassword}
            setShowConfirmPassword={setShowConfirmPassword}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleGoogleRegister={handleGoogleRegister}
            validateEmail={validateEmail}
            validatePassword={validatePassword}
            setErrors={setErrors}
          />
        )}

        {/* Type Selection Section */}
        {currentSection === 'type' && (
          <AccountType
            setCurrentSection={setCurrentSection}
            setCurrentStep={setCurrentStep}
            setErrors={setErrors}
          />
        )}

        {/* KYC Form Section */}
        {currentSection === 'kyc' && (
          <KYC
            currentStep={currentStep}
            kycData={kycData}
            errors={errors}
            locationStatus={locationStatus}
            locationLoading={locationLoading}
            locationError={locationError}
            faceVerification={faceVerification}
            videoRef={videoRef}
            handleKycChange={handleKycChange}
            handleFileUpload={handleFileUpload}
            requestRealtimeLocation={requestRealtimeLocation}
            nextStep={nextStep}
            prevStep={prevStep}
            startCamera={startCamera}
            captureFace={captureFace}
            completeVerification={completeVerification}
            setErrors={setErrors}
          />
        )}

        {/* KYB Form Section */}
        {currentSection === 'kyb' && (
          <KYB
            currentStep={currentStep}
            kybData={kybData}
            errors={errors}
            locationStatus={locationStatus}
            locationLoading={locationLoading}
            locationError={locationError}
            companyProfilePreview={companyProfilePreview}
            handleKybChange={handleKybChange}
            handleFileUpload={handleFileUpload}
            requestRealtimeLocation={requestRealtimeLocation}
            nextStep={nextStep}
            prevStep={prevStep}
            completeVerification={completeVerification}
            validateEmail={validateEmail}
            validatePhoneNumber={validatePhoneNumber}
            setErrors={setErrors}
          />
        )}

        {/* Success Section */}
        {currentSection === 'success' && <SuccessMessage />}
      </div>
    </div>
  );
};

export default Register;
