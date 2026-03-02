export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  diagnosis: string;
  status: 'Stable' | 'Critical' | 'Recovered';
  lastVisit: string;
}