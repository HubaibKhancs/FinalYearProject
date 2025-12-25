# Register Component Architecture

## Component Hierarchy

```
Register.jsx (Main Container)
│
├── RegisterCredentials.jsx
│   └── Email/Password Registration Form
│
├── AccountType.jsx
│   ├── Individual Account Option
│   └── Business Account Option
│
├── KYC.jsx (Individual Account Verification)
│   ├── StepIndicator.jsx
│   ├── Step 1: Personal Information
│   │   ├── Full Name
│   │   ├── CNIC Number
│   │   ├── Location (with GPS)
│   │   ├── City
│   │   ├── State
│   │   └── Country
│   ├── Step 2: Document Upload
│   │   ├── CNIC Front
│   │   └── CNIC Back
│   └── Step 3: Face Verification
│       ├── Camera Stream
│       └── Snapshot Capture
│
├── KYB.jsx (Business Account Verification)
│   ├── StepIndicator.jsx
│   ├── Step 1: Business Information
│   │   ├── Business Name
│   │   ├── Business Type
│   │   ├── Business Category
│   │   └── Registration Number
│   ├── Step 2: Business Details
│   │   ├── Business Address (with GPS)
│   │   ├── City/State/Country
│   │   ├── Business Email
│   │   └── Contact Number (with country code)
│   └── Step 3: Document Upload
│       ├── Company Profile Document
│       └── Tax Identification Number
│
└── SuccessMessage.jsx
    └── Verification Success Screen
```

## State Management

All state is managed in the main **Register.jsx** component:

### Form State
- `formData`: Email, password, confirmPassword
- `kycData`: Individual account data (9 fields)
- `kybData`: Business account data (13 fields)

### UI State
- `currentSection`: 'register' | 'type' | 'kyc' | 'kyb' | 'success'
- `currentStep`: 1 | 2 | 3
- `errors`: Validation error messages
- `showPassword`: Password visibility toggle
- `showConfirmPassword`: Confirm password visibility toggle

### Location State
- `locationStatus`: { kyc: string, kyb: string }
- `locationLoading`: { kyc: boolean, kyb: boolean }
- `locationError`: { kyc: string, kyb: string }
- `locationAttempted`: { kyc: boolean, kyb: boolean }

### Camera State (KYC)
- `faceVerification`: { stream, hasCaptured, snapshot, error }
- `videoRef`: Reference to video element

### File Upload State (KYB)
- `companyProfilePreview`: Preview URL for uploaded document

## Props Flow

### RegisterCredentials receives:
- formData, errors
- showPassword, showConfirmPassword
- setShowPassword, setShowConfirmPassword
- handleChange, handleSubmit, handleGoogleRegister
- validateEmail, validatePassword, setErrors

### AccountType receives:
- setCurrentSection, setCurrentStep, setErrors

### KYC receives:
- currentStep, kycData, errors
- locationStatus, locationLoading, locationError
- faceVerification, videoRef
- handleKycChange, handleFileUpload
- requestRealtimeLocation, nextStep, prevStep
- startCamera, captureFace, completeVerification
- setErrors

### KYB receives:
- currentStep, kybData, errors
- locationStatus, locationLoading, locationError
- companyProfilePreview
- handleKybChange, handleFileUpload
- requestRealtimeLocation, nextStep, prevStep
- completeVerification
- validateEmail, validatePhoneNumber, setErrors

### SuccessMessage receives:
- (No props - static component)

## Validation Functions

All validation functions remain in **Register.jsx**:
- `validateEmail(value)`
- `validatePassword(value)`
- `validatePhoneNumber(value)`
- `validateRegisterStep()`
- `validateKycStep1()`
- `validateKycStep2()`
- `validateKybStep1()`
- `validateKybStep2()`
- `validateKybStep3()`

## Helper Functions

Utility functions in **Register.jsx**:
- `getPosition()` - Get GPS coordinates
- `fetchLocationDetails(lat, lon)` - Reverse geocoding
- `formatLocationLabel(city, state, country, fallback)` - Format location string
- `requestRealtimeLocation(target)` - Request and process location
- `stopCamera()` - Stop camera stream
- `startCamera()` - Start camera stream
- `captureFace()` - Capture photo from video stream

## Event Handlers

All handlers in **Register.jsx**:
- `handleChange(e)` - Form data changes
- `handleKycChange(e)` - KYC data changes
- `handleKybChange(e)` - KYB data changes
- `handleSubmit(e)` - Form submission
- `handleGoogleRegister()` - Google OAuth
- `handleFileUpload(e, field, type)` - File uploads
- `nextStep()` - Navigate to next step
- `prevStep()` - Navigate to previous step
- `completeVerification()` - Complete registration

## Constants

Defined in respective components:
- **Register.jsx**: allowedProfileTypes, MAX_COMPANY_PROFILE_SIZE_MB, countryDialCodes
- **KYB.jsx**: businessCategoryOptions, countryDialCodes (duplicated for component independence)
