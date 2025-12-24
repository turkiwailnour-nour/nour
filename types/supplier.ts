export type SupplierCategory = 
  | 'wood'
  | 'fabric'
  | 'hardware'
  | 'metal'
  | 'glass'
  | 'upholstery'
  | 'leather'
  | 'foam'
  | 'paint'
  | 'adhesives';

export type SupplierStatus = 'active' | 'inactive';

export type PaymentTerms = 
  | 'net-30'
  | 'net-60'
  | 'net-90'
  | 'due-on-receipt'
  | 'advance-payment';

export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface ContactInformation {
  primaryPhone: string;
  alternativePhone?: string;
  primaryEmail: string;
  alternativeEmail?: string;
  website?: string;
  address: Address;
  contactPersonName: string;
}

export interface FiscalInformation {
  taxId: string;
  businessRegistrationNumber: string;
  businessLicenseNumber: string;
  licenseExpirationDate: string;
  incorporationDate: string;
  financialYearStart: number; // 1-12 (month)
  financialYearEnd: number; // 1-12 (month)
  paymentTerms: PaymentTerms;
  bankAccountName: string;
  bankAccountNumber: string;
  bankName: string;
  bankAddress: string;
  accountHolderName: string;
  currencyPreference: string;
}

export interface AdditionalInformation {
  certifications?: string[];
  contractStartDate?: string;
  contractEndDate?: string;
  notes?: string;
  documents?: string[];
}

export interface Supplier {
  id: string;
  companyName: string;
  category: SupplierCategory;
  status: SupplierStatus;
  createdDate: string;
  lastUpdatedDate: string;
  contactInformation: ContactInformation;
  fiscalInformation: FiscalInformation;
  additionalInformation?: AdditionalInformation;
}

export type SupplierFormData = Omit<Supplier, 'id' | 'createdDate' | 'lastUpdatedDate'>;
