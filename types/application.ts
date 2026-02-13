export interface VetDetails {
  vetName: string;
  practiceName: string;
  practiceAddress: string;
  phone: string;
  email: string;
}

export interface OwnerDetails {
  ownerName: string;
  address: string;
  phone: string;
  email: string;
}

export interface AnimalInfo {
  animalId: string;
  species: string;
  breed: string;
  age: string;
  sex: string;
  reproductiveStatus: string;
}

export interface SampleDetails {
  sampleTypes: string[];
  numberOfSamples: number;
  dateCollected: string;
}

export interface AdditionalInfo {
  clinicalHistory: string;
  priorTherapy: string;
  fastingSample: 'yes' | 'no';
  urgency: 'Routine' | 'Urgent';
}

export interface ApplicationFormData {
  vetDetails: VetDetails;
  ownerDetails: OwnerDetails;
  animalInfo: AnimalInfo;
  sampleDetails: SampleDetails;
  testsRequested: { id: string; label: string; price: number; quantity: number }[];
  additionalInfo: AdditionalInfo;
}
