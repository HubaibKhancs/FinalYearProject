import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBidContext } from '../../Context/BidContext';
import Footer from './Footer';

const BidSubmittingForm = () => {
  const navigate = useNavigate();
  const { addNotification } = useBidContext();
  const [formData, setFormData] = useState({
    category: '',
    subCategory: '',
    title: '',
    quantity: '',
    details: '',
    file: null,

    // Additional comprehensive fields
    productType: '',
    specifications: '',
    qualityStandards: '',
    deliveryLocation: '',
    deliveryDate: '',
    paymentTerms: '',
    location: '',
    agreeTerms: false,
    confirmAccuracy: false,

    // Technical specifications based on category
    technicalSpecs: {}
  });

  const [availableSubCategories, setAvailableSubCategories] = useState([]);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  // Function to get current location using Geolocation API
  const getCurrentLocation = () => {
    console.log('getCurrentLocation called');
    setIsGettingLocation(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        console.log('Position obtained:', position.coords);
        const { latitude, longitude } = position.coords;

        // Set coordinates immediately as fallback
        const coordinatesString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        setFormData(prev => ({
          ...prev,
          location: coordinatesString
        }));

        // Try to get human-readable address (optional enhancement)
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
            {
              method: 'GET',
              headers: {
                'Accept': 'application/json',
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            console.log('Geocoding response:', data);

            // Use display_name if available (it's usually well formatted)
            if (data.display_name) {
              setFormData(prev => ({
                ...prev,
                location: data.display_name
              }));
              setIsGettingLocation(false);
              return;
            }

            // Build address from address parts
            const address = data.address || {};
            const addressParts = [];

            if (address.road) addressParts.push(address.road);
            if (address.house_number) addressParts.push(address.house_number);
            if (address.suburb || address.neighbourhood) addressParts.push(address.suburb || address.neighbourhood);
            if (address.city || address.town || address.village) addressParts.push(address.city || address.town || address.village);
            if (address.state || address.region) addressParts.push(address.state || address.region);
            if (address.postcode) addressParts.push(address.postcode);
            if (address.country) addressParts.push(address.country);

            if (addressParts.length > 0) {
              setFormData(prev => ({
                ...prev,
                location: addressParts.join(', ')
              }));
            }
          }
        } catch (geocodeError) {
          console.log('Geocoding failed, coordinates already set:', geocodeError);
          // Coordinates are already set, so this is fine
        }

        setIsGettingLocation(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        let errorMessage = 'Unable to retrieve your location.';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions in your browser settings and try again.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable. Please check your device settings.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'An error occurred while getting your location.';
        }

        setLocationError(errorMessage);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  // Automatically get location when component mounts (with user permission)
  useEffect(() => {
    // Optionally auto-detect location on mount (commented out to let user control it)
    // Uncomment the line below if you want automatic location detection
    // getCurrentLocation();
  }, []);

  const categories = [
    { value: 'electronics', label: 'Electronics & IT Equipment' },
    { value: 'medical', label: 'Medical Supplies & Equipment' },
    { value: 'construction', label: 'Construction Materials' },
    { value: 'vehicle', label: 'Vehicles & Transportation' },
    { value: 'furniture', label: 'Office Furniture' },
    { value: 'it', label: 'IT Services & Software' },
    { value: 'office', label: 'Office Supplies' },
    { value: 'agriculture', label: 'Agricultural Products' },
    { value: 'textile', label: 'Textiles & Garments' },
    { value: 'chemical', label: 'Chemicals & Raw Materials' },
    { value: 'energy', label: 'Energy & Power Equipment' },
    { value: 'telecom', label: 'Telecommunications' },
    { value: 'education', label: 'Educational Materials' },
    { value: 'other', label: 'Other' }
  ];

  const subCategoryOptions = {
    electronics: [
      { value: 'laptops', label: 'Laptops & Notebooks' },
      { value: 'smartphones', label: 'Smartphones & Tablets' },
      { value: 'servers', label: 'Servers & Networking' },
      { value: 'peripherals', label: 'Peripherals & Accessories' }
    ],
    medical: [
      { value: 'consumables', label: 'Medical Consumables' },
      { value: 'equipment', label: 'Hospital Equipment' },
      { value: 'pharma', label: 'Pharmaceuticals' }
    ],
    construction: [
      { value: 'materials', label: 'Construction Materials' },
      { value: 'tools', label: 'Tools & Machinery' },
      { value: 'safety', label: 'Safety Equipment' }
    ],
    vehicle: [
      { value: 'passenger', label: 'Passenger Vehicles' },
      { value: 'commercial', label: 'Commercial & Heavy Vehicles' },
      { value: 'parts', label: 'Spare Parts & Accessories' }
    ],
    furniture: [
      { value: 'office', label: 'Office Furniture' },
      { value: 'reception', label: 'Reception & Lounge' },
      { value: 'storage', label: 'Storage Solutions' }
    ],
    it: [
      { value: 'software', label: 'Software & Licensing' },
      { value: 'infrastructure', label: 'Infrastructure & Cloud' },
      { value: 'services', label: 'Managed IT Services' }
    ],
    office: [
      { value: 'stationery', label: 'Stationery & Paper' },
      { value: 'cleaning', label: 'Cleaning Supplies' },
      { value: 'pantry', label: 'Pantry & Kitchen' }
    ],
    agriculture: [
      { value: 'seeds', label: 'Seeds & Crops' },
      { value: 'machinery', label: 'Agricultural Machinery' },
      { value: 'fertilizers', label: 'Fertilizers & Pesticides' }
    ],
    textile: [
      { value: 'fabrics', label: 'Fabrics & Raw Materials' },
      { value: 'garments', label: 'Garments & Apparel' },
      { value: 'accessories', label: 'Textile Accessories' }
    ],
    chemical: [
      { value: 'industrial', label: 'Industrial Chemicals' },
      { value: 'laboratory', label: 'Laboratory Chemicals' },
      { value: 'cleaning', label: 'Cleaning & Hygiene' }
    ],
    energy: [
      { value: 'solar', label: 'Solar & Renewable' },
      { value: 'generators', label: 'Generators & Backup' },
      { value: 'batteries', label: 'Batteries & Storage' }
    ],
    telecom: [
      { value: 'networking', label: 'Networking Equipment' },
      { value: 'devices', label: 'Telecom Devices' },
      { value: 'services', label: 'Telecom Services' }
    ],
    education: [
      { value: 'books', label: 'Books & Print' },
      { value: 'lab', label: 'Laboratory Equipment' },
      { value: 'digital', label: 'Digital Learning Tools' }
    ],
    other: [
      { value: 'general', label: 'General Requirements' }
    ]
  };

  const infoPanelSteps = [
    {
      title: 'Describe your requirement',
      description: 'Share the categories, technical specs, and documents suppliers should know.'
    },
    {
      title: 'Receive qualified bids',
      description: 'We\'ll notify matching sellers so they can respond with accurate proposals.'
    },
    {
      title: 'Compare and award',
      description: 'Review bids inside your dashboard and award the best-fit supplier.'
    }
  ];

  const infoPanelHighlights = [
    {
      title: 'Response window',
      description: 'Most buyers receive qualified bids within 24-72 hours.'
    },
    {
      title: 'Support',
      description: 'Need help? Our sourcing experts are available to guide your request.'
    }
  ];

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]:
        type === 'file'
          ? files[0]
          : type === 'checkbox'
            ? checked
            : value
    }));
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    const nextSubCategories = subCategoryOptions[category] || [];
    setFormData(prev => ({
      ...prev,
      category,
      subCategory: '',
      title: '', // Reset product name when category changes
      technicalSpecs: {} // Reset technical specs
    }));
    setAvailableSubCategories(nextSubCategories);
  };

  const handleSubCategoryChange = (e) => {
    const subCategory = e.target.value;
    setFormData(prev => ({
      ...prev,
      subCategory,
      technicalSpecs: {}
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms || !formData.confirmAccuracy) {
      alert('Please review and accept the agreements before submitting.');
      return;
    }

    // Create bid data with unique ID
    const bidData = {
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    // Add notification in real-time
    addNotification(bidData);

    console.log('Bid submitted:', bidData);
    alert('Bid submitted successfully! A notification has been created.');

    // Reset form
    setFormData({
      category: '',
      subCategory: '',
      title: '',
      quantity: '',
      details: '',
      file: null,
      productType: '',
      specifications: '',
      qualityStandards: '',
      deliveryLocation: '',
      deliveryDate: '',
      paymentTerms: '',
      location: '',
      agreeTerms: false,
      confirmAccuracy: false,
      technicalSpecs: {}
    });
    setAvailableSubCategories([]);

    // Optional: Navigate to notifications page
    // navigate('/notification');
  };

  // Render category-specific fields
  const renderCategorySpecificFields = () => {
    switch (formData.category) {
      case 'electronics':
        return (
          <div className="space-y-4 sm:space-y-5 transition-all duration-300 p-4 sm:p-5 rounded-xl" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4" style={{ color: '#3FA9F5' }}>Technical Specifications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Brand
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.technicalSpecs.brand || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, brand: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., Dell, HP, Samsung"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Specifications
                </label>
                <input
                  type="text"
                  name="specifications"
                  value={formData.technicalSpecs.specifications || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, specifications: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., 16GB RAM, 512GB SSD"
                />
              </div>
            </div>
            {formData.subCategory === 'laptops' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Processor
                  </label>
                  <input
                    type="text"
                    name="processor"
                    value={formData.technicalSpecs.processor || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, processor: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., Intel i7, AMD Ryzen 7"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Memory
                  </label>
                  <input
                    type="text"
                    name="memory"
                    value={formData.technicalSpecs.memory || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, memory: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 16GB DDR4"
                  />
                </div>
              </div>
            )}
            {formData.subCategory === 'servers' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Rack Size
                  </label>
                  <input
                    type="text"
                    name="rackSize"
                    value={formData.technicalSpecs.rackSize || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, rackSize: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 2U, 4U"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Storage Capacity
                  </label>
                  <input
                    type="text"
                    name="storage"
                    value={formData.technicalSpecs.storage || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, storage: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 10TB SSD"
                  />
                </div>
              </div>
            )}
          </div>
        );

      case 'it':
        return (
          <div className="space-y-4 sm:space-y-5 transition-all duration-300 p-4 sm:p-5 rounded-xl" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4" style={{ color: '#3FA9F5' }}>Technical Specifications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Service Scope
                </label>
                <input
                  type="text"
                  name="serviceScope"
                  value={formData.technicalSpecs.serviceScope || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, serviceScope: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., Implementation, Support, Migration"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Users / Licenses
                </label>
                <input
                  type="number"
                  min="1"
                  name="licenseCount"
                  value={formData.technicalSpecs.licenseCount || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, licenseCount: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., 250"
                />
              </div>
            </div>
            {formData.subCategory === 'software' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Deployment Preference
                  </label>
                  <select
                    name="deployment"
                    value={formData.technicalSpecs.deployment || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, deployment: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Deployment</option>
                    <option value="cloud">Cloud / SaaS</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="on-premise">On-Premise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Integration Requirements
                  </label>
                  <input
                    type="text"
                    name="integration"
                    value={formData.technicalSpecs.integration || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, integration: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., CRM, ERP, HRMS"
                  />
                </div>
              </div>
            )}
            {formData.subCategory === 'infrastructure' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Infrastructure Type
                  </label>
                  <input
                    type="text"
                    name="infrastructureType"
                    value={formData.technicalSpecs.infrastructureType || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, infrastructureType: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., Data Center, Cloud, Hybrid"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    SLA Requirement
                  </label>
                  <input
                    type="text"
                    name="slaRequirement"
                    value={formData.technicalSpecs.slaRequirement || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, slaRequirement: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 99.9% uptime"
                  />
                </div>
              </div>
            )}
          </div>
        );

      case 'vehicle':
        return (
          <div className="space-y-4 sm:space-y-5 transition-all duration-300 p-4 sm:p-5 rounded-xl" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4" style={{ color: '#3FA9F5' }}>Technical Specifications</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Vehicle Type
                </label>
                <select
                  name="vehicleType"
                  value={formData.technicalSpecs.vehicleType || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, vehicleType: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Select Type</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="motorcycle">Motorcycle</option>
                </select>
              </div>
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Fuel Type
                </label>
                <select
                  name="fuelType"
                  value={formData.technicalSpecs.fuelType || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, fuelType: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Select Fuel</option>
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Electric</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Transmission
                </label>
                <select
                  name="transmission"
                  value={formData.technicalSpecs.transmission || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, transmission: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Select Transmission</option>
                  <option value="manual">Manual</option>
                  <option value="automatic">Automatic</option>
                </select>
              </div>
            </div>
            {formData.subCategory === 'commercial' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Payload Capacity
                  </label>
                  <input
                    type="text"
                    name="payload"
                    value={formData.technicalSpecs.payload || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, payload: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 15 Tons"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Axle Configuration
                  </label>
                  <input
                    type="text"
                    name="axleConfiguration"
                    value={formData.technicalSpecs.axleConfiguration || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, axleConfiguration: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 6x4, 8x4"
                  />
                </div>
              </div>
            )}
            {formData.subCategory === 'parts' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Part Category
                  </label>
                  <input
                    type="text"
                    name="partCategory"
                    value={formData.technicalSpecs.partCategory || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, partCategory: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., Brakes, Engine Components"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Compatible Models
                  </label>
                  <input
                    type="text"
                    name="compatibleModels"
                    value={formData.technicalSpecs.compatibleModels || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, compatibleModels: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., Toyota HiAce 2018+"
                  />
                </div>
              </div>
            )}
          </div>
        );

      case 'construction':
        return (
          <div className="space-y-4 sm:space-y-5 transition-all duration-300 p-4 sm:p-5 rounded-xl" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4" style={{ color: '#3FA9F5' }}>Technical Specifications</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Material Grade
                </label>
                <input
                  type="text"
                  name="materialGrade"
                  value={formData.technicalSpecs.materialGrade || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, materialGrade: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., Grade 40, ASTM A36"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                  Standards Compliance
                </label>
                <input
                  type="text"
                  name="standards"
                  value={formData.technicalSpecs.standards || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    technicalSpecs: { ...prev.technicalSpecs, standards: e.target.value }
                  }))}
                  className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                  style={{
                    borderColor: '#E5E7EB',
                    color: '#333333',
                    backgroundColor: '#FFFFFF'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3FA9F5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E5E7EB';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="e.g., ISO, ASTM, BS"
                />
              </div>
            </div>
            {formData.subCategory === 'tools' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Power Requirement
                  </label>
                  <input
                    type="text"
                    name="powerRequirement"
                    value={formData.technicalSpecs.powerRequirement || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, powerRequirement: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., 220V / 50Hz"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Tool Category
                  </label>
                  <input
                    type="text"
                    name="toolCategory"
                    value={formData.technicalSpecs.toolCategory || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, toolCategory: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., Drilling, Cutting"
                  />
                </div>
              </div>
            )}
            {formData.subCategory === 'safety' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Certification Level
                  </label>
                  <input
                    type="text"
                    name="certification"
                    value={formData.technicalSpecs.certification || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, certification: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., ANSI, OSHA"
                  />
                </div>
                <div>
                  <label className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                    Usage Environment
                  </label>
                  <input
                    type="text"
                    name="usageEnvironment"
                    value={formData.technicalSpecs.usageEnvironment || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      technicalSpecs: { ...prev.technicalSpecs, usageEnvironment: e.target.value }
                    }))}
                    className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                    placeholder="e.g., High-Rise Construction"
                  />
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 leading-tight"
            style={{
              background: 'linear-gradient(135deg, #1F3A93 0%, #3FA9F5 45%, #F39C12 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
          >
            Bid Submitting
          </h1>
          <p className="text-sm sm:text-base max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Share the full scope of your product or service requirements so qualified suppliers can respond with accurate proposals.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div className="flex-1">
            <div className="bg-white rounded-[32px] shadow-xl border border-[#E5E7EB] overflow-hidden">
              <div className="px-5 sm:px-7 md:px-8 lg:px-10 py-4 sm:py-5 border-b" style={{ borderColor: '#E5E7EB', backgroundColor: '#FDFDFE' }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#6B7280' }}>
                      Submit a new request
                    </p>
                    <p className="text-xl font-bold" style={{ color: '#333333' }}>Bid Submitting Form</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#6B7280' }}>
                    <span className="inline-flex h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#3FA9F5' }}></span>
                    Real-time visibility for matched suppliers
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-7 space-y-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <section className="space-y-5 sm:space-y-6">
                    <div>
                      <label htmlFor="category" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Category <span style={{ color: '#E63946' }}>*</span>
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleCategoryChange}
                        className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                        style={{
                          borderColor: '#E5E7EB',
                          color: '#333333',
                          backgroundColor: '#FFFFFF'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#3FA9F5';
                          e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#E5E7EB';
                          e.target.style.boxShadow = 'none';
                        }}
                        required
                      >
                        <option value="">Select a category</option>
                        {categories.map(cat => (
                          <option key={cat.value} value={cat.value}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formData.category && availableSubCategories.length > 0 && (
                      <div className="transition-all duration-300 ease-in-out">
                        <label htmlFor="subCategory" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                          Sub-Category <span style={{ color: '#E63946' }}>*</span>
                        </label>
                        <select
                          id="subCategory"
                          name="subCategory"
                          value={formData.subCategory}
                          onChange={handleSubCategoryChange}
                          className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                          style={{
                            borderColor: '#E5E7EB',
                            color: '#333333',
                            backgroundColor: '#FFFFFF'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#3FA9F5';
                            e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#E5E7EB';
                            e.target.style.boxShadow = 'none';
                          }}
                          required
                        >
                          <option value="">Select a sub-category</option>
                          {availableSubCategories.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Product Name */}
                    <div>
                      <label htmlFor="title" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Product/Service Name <span style={{ color: '#E63946' }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                        style={{
                          borderColor: '#E5E7EB',
                          color: '#333333',
                          backgroundColor: '#FFFFFF'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#3FA9F5';
                          e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#E5E7EB';
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="Enter product/service name"
                        required
                      />
                    </div>

                    {/* Category Specific Fields */}
                    {formData.category && renderCategorySpecificFields()}
                  </section>

                  <section className="space-y-5 sm:space-y-6">
                    {/* Quantity */}
                    <div>
                      <label htmlFor="quantity" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Quantity Required <span style={{ color: '#E63946' }}>*</span>
                      </label>
                      <input
                        type="text"
                        id="quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                        style={{
                          borderColor: '#E5E7EB',
                          color: '#333333',
                          backgroundColor: '#FFFFFF'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#3FA9F5';
                          e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#E5E7EB';
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="e.g., 10,000 boxes, 5 pallets, 100 units"
                        required
                      />
                    </div>

                    {/* Additional Details */}
                    <div>
                      <label htmlFor="details" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Additional Details & Specifications
                      </label>
                      <textarea
                        id="details"
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        rows="4"
                        className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base resize-y focus:ring-2 focus:ring-offset-1"
                        style={{
                          borderColor: '#E5E7EB',
                          color: '#333333',
                          backgroundColor: '#FFFFFF'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#3FA9F5';
                          e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#E5E7EB';
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="Provide any additional information about your requirements..."
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label htmlFor="location" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Location <span style={{ color: '#E63946' }}>*</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          className="flex-1 p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1"
                          style={{
                            borderColor: '#E5E7EB',
                            color: '#333333',
                            backgroundColor: '#FFFFFF'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#3FA9F5';
                            e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#E5E7EB';
                            e.target.style.boxShadow = 'none';
                          }}
                          placeholder="Enter your location or click to detect automatically"
                          required
                        />
                        <button
                          type="button"
                          onClick={getCurrentLocation}
                          disabled={isGettingLocation}
                          className="px-4 sm:px-5 py-3 sm:py-3.5 rounded-lg text-sm sm:text-base font-semibold transition-all duration-200 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed text-white flex items-center gap-2"
                          style={{
                            backgroundColor: isGettingLocation ? '#9CA3AF' : '#3FA9F5'
                          }}
                          onMouseEnter={(e) => {
                            if (!isGettingLocation) {
                              e.target.style.backgroundColor = '#2E8DD8';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isGettingLocation) {
                              e.target.style.backgroundColor = '#3FA9F5';
                            }
                          }}
                        >
                          {isGettingLocation ? (
                            <>
                              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span className="hidden sm:inline">Getting...</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span className="hidden sm:inline">Detect</span>
                            </>
                          )}
                        </button>
                      </div>
                      {locationError && (
                        <p className="mt-2 text-sm" style={{ color: '#E63946' }}>
                          {locationError}
                        </p>
                      )}
                    </div>

                    {/* File Upload */}
                    <div>
                      <label htmlFor="file" className="block text-sm sm:text-base font-semibold mb-2" style={{ color: '#333333' }}>
                        Attach File (Optional)
                      </label>
                      <input
                        type="file"
                        id="file"
                        name="file"
                        onChange={handleChange}
                        className="w-full p-3 sm:p-3.5 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base focus:ring-2 focus:ring-offset-1 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:cursor-pointer"
                        style={{
                          borderColor: '#E5E7EB',
                          color: '#333333',
                          backgroundColor: '#FFFFFF'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#3FA9F5';
                          e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#E5E7EB';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </section>

                  <div className="space-y-3 sm:space-y-4">
                    {[
                      {
                        key: 'agreeTerms',
                        label: 'I agree to the terms and conditions'
                      },
                      {
                        key: 'confirmAccuracy',
                        label: 'I confirm all provided information is accurate'
                      }
                    ].map(({ key, label }) => {
                      const checked = formData[key];
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-3 cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            name={key}
                            checked={checked}
                            onChange={handleChange}
                            className="sr-only"
                            required
                          />
                          <span
                            className={`relative mt-1 flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-200 ${checked
                              ? 'border-transparent'
                              : 'border-[#D1D5DB] bg-white'
                              }`}
                            style={checked ? { backgroundColor: '#3FA9F5' } : {}}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="none"
                              className={`h-3 w-3 text-white transition-all duration-200 ${checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                                }`}
                            >
                              <path
                                d="M5 10.5l3 3 7-7"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="text-sm sm:text-base font-medium" style={{ color: '#333333' }}>
                            {label}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-lg focus:outline-none focus:ring-4 focus:ring-[#F39C12]/30 text-white"
                      style={{
                        backgroundColor: '#F39C12'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#D68910';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#F39C12';
                      }}
                    >
                      Submit Bid
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <aside className="w-full lg:w-80 space-y-6">
            <div className="bg-white rounded-3xl shadow-lg border border-[#E5E7EB] p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-2xl flex items-center justify-center text-white font-semibold" style={{ backgroundColor: '#3FA9F5' }}>
                  BID
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] font-semibold" style={{ color: '#6B7280' }}>How it Works</p>
                  <p className="text-lg font-bold" style={{ color: '#333333' }}>Using Bid Submitting</p>
                </div>
              </div>
              <div className="space-y-4">
                {infoPanelSteps.map((step, index) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <span className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold" style={{ backgroundColor: '#F2F7FF', color: '#3FA9F5' }}>
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#333333' }}>{step.title}</p>
                      <p className="text-xs sm:text-sm" style={{ color: '#6B7280' }}>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {infoPanelHighlights.map((item) => (
              <div key={item.title} className="bg-white rounded-3xl shadow-lg border border-[#E5E7EB] p-5 sm:p-6">
                <p className="text-sm font-semibold mb-1" style={{ color: '#333333' }}>{item.title}</p>
                <p className="text-sm" style={{ color: '#6B7280' }}>{item.description}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BidSubmittingForm;