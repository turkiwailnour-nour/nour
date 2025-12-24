'use client';

import { Supplier } from '@/types/supplier';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface SupplierProfileProps {
  supplier: Supplier;
}

export default function SupplierProfile({ supplier }: SupplierProfileProps) {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const response = await fetch(`/api/suppliers/${supplier.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/suppliers');
      } else {
        alert('Failed to delete supplier');
      }
    } catch {
      alert('Failed to delete supplier');
    } finally {
      setDeleting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatPaymentTerms = (terms: string) => {
    return terms.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Actions Bar - Hidden on print */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6 flex gap-3 print:hidden">
        <button
          onClick={() => router.push(`/suppliers/${supplier.id}/edit`)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
        >
          Edit Supplier
        </button>
        <button
          onClick={handlePrint}
          className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
        >
          Print Profile
        </button>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md transition-colors ml-auto"
        >
          Delete Supplier
        </button>
      </div>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {supplier.companyName}
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-lg text-gray-600 capitalize">
                {supplier.category}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  supplier.status === 'active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {supplier.status}
              </span>
            </div>
          </div>
          <div className="text-right text-sm text-gray-500">
            <div>Created: {formatDate(supplier.createdDate)}</div>
            <div>Updated: {formatDate(supplier.lastUpdatedDate)}</div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
          Contact Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Contact Person
            </label>
            <p className="text-gray-900 font-medium">
              {supplier.contactInformation.contactPersonName}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Primary Phone
            </label>
            <p className="text-gray-900">{supplier.contactInformation.primaryPhone}</p>
          </div>

          {supplier.contactInformation.alternativePhone && (
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Alternative Phone
              </label>
              <p className="text-gray-900">{supplier.contactInformation.alternativePhone}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Primary Email
            </label>
            <p className="text-gray-900">{supplier.contactInformation.primaryEmail}</p>
          </div>

          {supplier.contactInformation.alternativeEmail && (
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Alternative Email
              </label>
              <p className="text-gray-900">{supplier.contactInformation.alternativeEmail}</p>
            </div>
          )}

          {supplier.contactInformation.website && (
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Website
              </label>
              <a
                href={supplier.contactInformation.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {supplier.contactInformation.website}
              </a>
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Physical Address
            </label>
            <p className="text-gray-900">
              {supplier.contactInformation.address.street}<br />
              {supplier.contactInformation.address.city}, {supplier.contactInformation.address.postalCode}<br />
              {supplier.contactInformation.address.country}
            </p>
          </div>
        </div>
      </div>

      {/* Fiscal Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
          Fiscal Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Tax ID / VAT Number
            </label>
            <p className="text-gray-900 font-mono">{supplier.fiscalInformation.taxId}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Business Registration Number
            </label>
            <p className="text-gray-900 font-mono">{supplier.fiscalInformation.businessRegistrationNumber}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Business License Number
            </label>
            <p className="text-gray-900 font-mono">{supplier.fiscalInformation.businessLicenseNumber}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              License Expiration Date
            </label>
            <p className="text-gray-900">{formatDate(supplier.fiscalInformation.licenseExpirationDate)}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Incorporation Date
            </label>
            <p className="text-gray-900">{formatDate(supplier.fiscalInformation.incorporationDate)}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Financial Year
            </label>
            <p className="text-gray-900">
              Month {supplier.fiscalInformation.financialYearStart} to Month {supplier.fiscalInformation.financialYearEnd}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Payment Terms
            </label>
            <p className="text-gray-900">{formatPaymentTerms(supplier.fiscalInformation.paymentTerms)}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Currency Preference
            </label>
            <p className="text-gray-900">{supplier.fiscalInformation.currencyPreference}</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-3">Banking Details</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Bank Account Name
            </label>
            <p className="text-gray-900">{supplier.fiscalInformation.bankAccountName}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Bank Account Number
            </label>
            <p className="text-gray-900 font-mono">{supplier.fiscalInformation.bankAccountNumber}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Account Holder Name
            </label>
            <p className="text-gray-900">{supplier.fiscalInformation.accountHolderName}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Bank Name
            </label>
            <p className="text-gray-900">{supplier.fiscalInformation.bankName}</p>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Bank Address
            </label>
            <p className="text-gray-900">{supplier.fiscalInformation.bankAddress}</p>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      {supplier.additionalInformation && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
            Additional Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supplier.additionalInformation.certifications && supplier.additionalInformation.certifications.length > 0 && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Certifications
                </label>
                <div className="flex flex-wrap gap-2">
                  {supplier.additionalInformation.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {supplier.additionalInformation.contractStartDate && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Contract Start Date
                </label>
                <p className="text-gray-900">{formatDate(supplier.additionalInformation.contractStartDate)}</p>
              </div>
            )}

            {supplier.additionalInformation.contractEndDate && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Contract End Date
                </label>
                <p className="text-gray-900">{formatDate(supplier.additionalInformation.contractEndDate)}</p>
              </div>
            )}

            {supplier.additionalInformation.notes && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Notes
                </label>
                <p className="text-gray-900 whitespace-pre-wrap">{supplier.additionalInformation.notes}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 print:hidden">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <strong>{supplier.companyName}</strong>? 
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="flex-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-md transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
