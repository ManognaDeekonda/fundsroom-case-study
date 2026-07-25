export interface Customer {
  id: string;
  name: string;
  mobile: string;
  email: string;
  businessName: string;
  gstNumber?: string;
  customerType: string;
  address: string;
  status: string;
  followUpDate?: string;
  notes?: string;
}