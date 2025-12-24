'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Supplier, SupplierCategory, SupplierStatus, PaymentTerms } from '@/types/supplier';

interface SupplierFormProps {
  supplier?: Supplier;
  isEdit?: boolean;
}

const categories: SupplierCategory[] = [
  'wood', 'fabric', 'hardware', 'metal', 'glass', 
  'upholstery', 'leather', 'foam', 'paint', 'adhesives'
];

const statuses: SupplierStatus[] = ['active', 'inactive'];

const paymentTermsOptions: PaymentTerms[] = [
  'net-30', 'net-60', 'net-90', 'due-on-receipt', 'advance-payment'
];

export default function SupplierForm({ supplier, isEdit = false }: SupplierFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    companyName: supplier?.companyName || '',
    category: supplier?.category || 'wood' as SupplierCategory,
    status: supplier?.status || 'active' as SupplierStatus,
    contactPersonName: supplier?.contactInformation.contactPersonName || '',
    primaryPhone: supplier?.contactInformation.primaryPhone || '',
    alternativePhone: supplier?.contactInformation.alternativePhone || '',
    primaryEmail: supplier?.contactInformation.primaryEmail || '',
    alternativeEmail: supplier?.contactInformation.alternativeEmail || '',
    website: supplier?.contactInformation.website || '',
    street: supplier?.contactInformation.address.street || '',
    city: supplier?.contactInformation.address.city || '',
    postalCode: supplier?.contactInformation.address.postalCode || '',
    country: supplier?.contactInformation.address.country || '',
    taxId: supplier?.fiscalInformation.taxId || '',
    businessRegistrationNumber: supplier?.fiscalInformation.businessRegistrationNumber || '',
    businessLicenseNumber: supplier?.fiscalInformation.businessLicenseNumber || '',
    licenseExpirationDate: supplier?.fiscalInformation.licenseExpirationDate || '',
    incorporationDate: supplier?.fiscalInformation.incorporationDate || '',
    financialYearStart: supplier?.fiscalInformation.financialYearStart || 1,
    financialYearEnd: supplier?.fiscalInformation.financialYearEnd || 12,
    paymentTerms: supplier?.fiscalInformation.paymentTerms || 'net-30' as PaymentTerms,
    bankAccountName: supplier?.fiscalInformation.bankAccountName || '',
    bankAccountNumber: supplier?.fiscalInformation.bankAccountNumber || '',
    bankName: supplier?.fiscalInformation.bankName || '',
    bankAddress: supplier?.fiscalInformation.bankAddress || '',
    accountHolderName: supplier?.fiscalInformation.accountHolderName || '',
    currencyPreference: supplier?.fiscalInformation.currencyPreference || 'USD',
    certifications: supplier?.additionalInformation?.certifications?.join(', ') || '',
    contractStartDate: supplier?.additionalInformation?.contractStartDate || '',
    contractEndDate: supplier?.additionalInformation?.contractEndDate || '',
    notes: supplier?.additionalInformation?.notes || '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const supplierData = {
        companyName: formData.companyName,
        category: formData.category,
        status: formData.status,
        contactInformation: {
          primaryPhone: formData.primaryPhone,
          alternativePhone: formData.alternativePhone || undefined,
          primaryEmail: formData.primaryEmail,
          alternativeEmail: formData.alternativeEmail || undefined,
          website: formData.website || undefined,
          address: {
            street: formData.street,
            city: formData.city,
            postalCode: formData.postalCode,
            country: formData.country,
          },
          contactPersonName: formData.contactPersonName,
        },
        fiscalInformation: {
          taxId: formData.taxId,
          businessRegistrationNumber: formData.businessRegistrationNumber,
          businessLicenseNumber: formData.businessLicenseNumber,
          licenseExpirationDate: formData.licenseExpirationDate,
          incorporationDate: formData.incorporationDate,
          financialYearStart: formData.financialYearStart,
          financialYearEnd: formData.financialYearEnd,
          paymentTerms: formData.paymentTerms,
          bankAccountName: formData.bankAccountName,
          bankAccountNumber: formData.bankAccountNumber,
          bankName: formData.bankName,
          bankAddress: formData.bankAddress,
          accountHolderName: formData.accountHolderName,
          currencyPreference: formData.currencyPreference,
        },
        additionalInformation: {
          certifications: formData.certifications ? formData.certifications.split(',').map(c => c.trim()) : [],
          contractStartDate: formData.contractStartDate || undefined,
          contractEndDate: formData.contractEndDate || undefined,
          notes: formData.notes || undefined,
        },
      };

      const url = isEdit ? `/api/suppliers/${supplier?.id}` : '/api/suppliers';
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supplierData),
      });

      if (!response.ok) {
        throw new Error('Failed to save supplier');
      }

      const savedSupplier = await response.json();
      router.push(`/suppliers/${savedSupplier.id}`);
    } catch {
      setError('Failed to save supplier. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Basic Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Basic Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as SupplierCategory })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status *
            </label>
            <select
              required
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as SupplierStatus })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Person Name *
            </label>
            <input
              type="text"
              required
              value={formData.contactPersonName}
              onChange={(e) => setFormData({ ...formData, contactPersonName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Phone *
            </label>
            <input
              type="tel"
              required
              value={formData.primaryPhone}
              onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Alternative Phone
            </label>
            <input
              type="tel"
              value={formData.alternativePhone}
              onChange={(e) => setFormData({ ...formData, alternativePhone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Email *
            </label>
            <input
              type="email"
              required
              value={formData.primaryEmail}
              onChange={(e) => setFormData({ ...formData, primaryEmail: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Alternative Email
            </label>
            <input
              type="email"
              value={formData.alternativeEmail}
              onChange={(e) => setFormData({ ...formData, alternativeEmail: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Website
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Street Address *
            </label>
            <input
              type="text"
              required
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City *
            </label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Postal Code *
            </label>
            <input
              type="text"
              required
              value={formData.postalCode}
              onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Country *
            </label>
            <input
              type="text"
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Fiscal Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Fiscal Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tax ID / VAT Number *
            </label>
            <input
              type="text"
              required
              value={formData.taxId}
              onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Business Registration Number *
            </label>
            <input
              type="text"
              required
              value={formData.businessRegistrationNumber}
              onChange={(e) => setFormData({ ...formData, businessRegistrationNumber: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Business License Number *
            </label>
            <input
              type="text"
              required
              value={formData.businessLicenseNumber}
              onChange={(e) => setFormData({ ...formData, businessLicenseNumber: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              License Expiration Date *
            </label>
            <input
              type="date"
              required
              value={formData.licenseExpirationDate}
              onChange={(e) => setFormData({ ...formData, licenseExpirationDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Incorporation Date *
            </label>
            <input
              type="date"
              required
              value={formData.incorporationDate}
              onChange={(e) => setFormData({ ...formData, incorporationDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Terms *
            </label>
            <select
              required
              value={formData.paymentTerms}
              onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value as PaymentTerms })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {paymentTermsOptions.map(term => (
                <option key={term} value={term}>
                  {term.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Financial Year Start (Month) *
            </label>
            <input
              type="number"
              required
              min="1"
              max="12"
              value={formData.financialYearStart}
              onChange={(e) => setFormData({ ...formData, financialYearStart: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Financial Year End (Month) *
            </label>
            <input
              type="number"
              required
              min="1"
              max="12"
              value={formData.financialYearEnd}
              onChange={(e) => setFormData({ ...formData, financialYearEnd: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank Account Name *
            </label>
            <input
              type="text"
              required
              value={formData.bankAccountName}
              onChange={(e) => setFormData({ ...formData, bankAccountName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank Account Number (IBAN) *
            </label>
            <input
              type="text"
              required
              value={formData.bankAccountNumber}
              onChange={(e) => setFormData({ ...formData, bankAccountNumber: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank Name *
            </label>
            <input
              type="text"
              required
              value={formData.bankName}
              onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank Address *
            </label>
            <input
              type="text"
              required
              value={formData.bankAddress}
              onChange={(e) => setFormData({ ...formData, bankAddress: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Holder Name *
            </label>
            <input
              type="text"
              required
              value={formData.accountHolderName}
              onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Currency Preference *
            </label>
            <input
              type="text"
              required
              value={formData.currencyPreference}
              onChange={(e) => setFormData({ ...formData, currencyPreference: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="USD, EUR, GBP, etc."
            />
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Additional Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Certifications (comma-separated)
            </label>
            <input
              type="text"
              value={formData.certifications}
              onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ISO 9001, FSC, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contract Start Date
            </label>
            <input
              type="date"
              value={formData.contractStartDate}
              onChange={(e) => setFormData({ ...formData, contractStartDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contract End Date
            </label>
            <input
              type="date"
              value={formData.contractEndDate}
              onChange={(e) => setFormData({ ...formData, contractEndDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-md transition-colors"
        >
          {loading ? 'Saving...' : isEdit ? 'Update Supplier' : 'Create Supplier'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 px-6 rounded-md transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
