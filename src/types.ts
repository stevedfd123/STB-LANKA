export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  brief: string;
  description: string;
  icon: string;
}

export interface Director {
  name: string;
  role: string;
  qualifications?: string;
  phone: string;
  email: string;
  bio: string;
  imageSeed: string;
}

export interface ClientStatement {
  statement: string;
  source?: string;
}

export interface ActivityItem {
  name: string;
  category: string;
}

export interface SimulationRequest {
  id: string;
  clientName: string;
  email: string;
  serviceType: string;
  urgency: 'Medium' | 'High' | 'Immediate (AOG/Bunker)';
  port: string;
  comments: string;
  status: 'Pending Assignment' | 'Surveyor Deployed' | 'Lab Testing' | 'Report Generated';
  timestamp: string;
}
