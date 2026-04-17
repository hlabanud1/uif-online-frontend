// Common types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
  success: boolean;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  realm: string;
  active: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface StaffUser extends User {
  role: StaffRole;
  department?: string;
  workload?: number;
}

export enum StaffRole {
  ADMIN = 'ADMIN',
  VERIFIER = 'VERIFIER',
  PROCESSOR = 'PROCESSOR',
  SUPERVISOR = 'SUPERVISOR',
  QA_REVIEWER = 'QA_REVIEWER',
  FRAUD_ANALYST = 'FRAUD_ANALYST',
}

export enum CaseStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  VERIFIED = 'VERIFIED',
  REQUIRES_INFO = 'REQUIRES_INFO',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ESCALATED = 'ESCALATED',
  CLOSED = 'CLOSED',
}

export enum CasePriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum CaseType {
  EMPLOYER_REGISTRATION = 'EMPLOYER_REGISTRATION',
  EMPLOYEE_CLAIM = 'EMPLOYEE_CLAIM',
  DECLARATION = 'DECLARATION',
  AMENDMENT = 'AMENDMENT',
  VERIFICATION = 'VERIFICATION',
  FRAUD_INVESTIGATION = 'FRAUD_INVESTIGATION',
}

export interface BackofficeCase {
  id: string;
  caseNumber: string;
  type: CaseType;
  status: CaseStatus;
  priority: CasePriority;
  employerName?: string;
  employerUifNumber?: string;
  employeeName?: string;
  employeeIdNumber?: string;
  assignedTo?: string;
  assignedToName?: string;
  createdDate: string;
  lastModifiedDate: string;
  dueDate?: string;
  notes?: string;
  claimLinked?: boolean;
  riskRating?: RiskRating;
}

export enum RiskRating {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export interface Employer {
  id: string;
  uifNumber?: string;
  registrationNumber?: string;
  tradingName: string;
  legalName?: string;
  employerType: EmployerType;
  numberOfEmployees: number;
  contactPerson: string;
  emailAddress: string;
  phoneNumber: string;
  physicalAddress: Address;
  postalAddress?: Address;
  taxNumber?: string;
  vatNumber?: string;
  status: string;
  registrationDate?: string;
  verificationStatus?: VerificationStatus;
  riskRating?: RiskRating;
}

export enum EmployerType {
  COMPANY = 'COMPANY',
  CLOSE_CORPORATION = 'CLOSE_CORPORATION',
  SOLE_PROPRIETOR = 'SOLE_PROPRIETOR',
  TRUST = 'TRUST',
  NPO = 'NPO',
  DOMESTIC = 'DOMESTIC',
  GOVERNMENT = 'GOVERNMENT',
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REQUIRES_INFO = 'REQUIRES_INFO',
  REJECTED = 'REJECTED',
}

export interface Address {
  id?: string;
  addressLine1: string;
  addressLine2?: string;
  suburb?: string;
  city: string;
  province: string;
  postalCode: string;
  country?: string;
}

export interface Document {
  id: string;
  documentType: DocumentType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedBy: string;
  uploadedDate: string;
  verificationStatus: VerificationStatus;
  verifiedBy?: string;
  verifiedDate?: string;
  notes?: string;
  downloadUrl?: string;
}

export enum DocumentType {
  ID_DOCUMENT = 'ID_DOCUMENT',
  PROOF_OF_ADDRESS = 'PROOF_OF_ADDRESS',
  REGISTRATION_CERTIFICATE = 'REGISTRATION_CERTIFICATE',
  BANK_STATEMENT = 'BANK_STATEMENT',
  TAX_CLEARANCE = 'TAX_CLEARANCE',
  CIPC_CERTIFICATE = 'CIPC_CERTIFICATE',
  UI54 = 'UI54',
  UI19 = 'UI19',
  SUPPORTING_DOCUMENT = 'SUPPORTING_DOCUMENT',
  OTHER = 'OTHER',
}

export interface VerificationChecklist {
  id: string;
  caseId: string;
  identityVerified: boolean;
  addressVerified: boolean;
  documentsVerified: boolean;
  cipcVerified: boolean;
  bankDetailsVerified: boolean;
  employeeCountVerified: boolean;
  notes?: string;
  completedBy?: string;
  completedDate?: string;
}

export interface CaseDecision {
  id: string;
  caseId: string;
  outcome: DecisionOutcome;
  reason?: string;
  notes?: string;
  decidedBy: string;
  decidedDate: string;
  approvalRequired: boolean;
  approvedBy?: string;
  approvedDate?: string;
}

export enum DecisionOutcome {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  REQUIRES_MORE_INFO = 'REQUIRES_MORE_INFO',
  ESCALATED = 'ESCALATED',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
}

export interface DashboardMetrics {
  totalCases: number;
  pendingCases: number;
  inProgressCases: number;
  completedToday: number;
  averageProcessingTime: number;
  highPriorityCases: number;
  myActiveCases: number;
  casesByStatus: Record<CaseStatus, number>;
  casesByType: Record<CaseType, number>;
  recentActivity: ActivityLog[];
}

export interface ActivityLog {
  id: string;
  caseId: string;
  caseNumber: string;
  action: string;
  performedBy: string;
  performedByName: string;
  timestamp: string;
  details?: string;
}

export interface FraudAlert {
  id: string;
  employerId?: string;
  employerName: string;
  employeeId?: string;
  employeeName?: string;
  alertType: AlertType;
  severity: RiskRating;
  description: string;
  detectedDate: string;
  status: string;
  investigatedBy?: string;
  resolutionNotes?: string;
}

export enum AlertType {
  DUPLICATE_REGISTRATION = 'DUPLICATE_REGISTRATION',
  SUSPICIOUS_PATTERN = 'SUSPICIOUS_PATTERN',
  IDENTITY_MISMATCH = 'IDENTITY_MISMATCH',
  MULTIPLE_CLAIMS = 'MULTIPLE_CLAIMS',
  UNUSUAL_ACTIVITY = 'UNUSUAL_ACTIVITY',
  DOCUMENT_FRAUD = 'DOCUMENT_FRAUD',
}

export interface Report {
  id: string;
  name: string;
  type: ReportType;
  format: ReportFormat;
  generatedBy: string;
  generatedDate: string;
  parameters?: Record<string, any>;
  downloadUrl?: string;
}

export enum ReportType {
  CASE_SUMMARY = 'CASE_SUMMARY',
  VERIFICATION_STATUS = 'VERIFICATION_STATUS',
  WORKLOAD_REPORT = 'WORKLOAD_REPORT',
  FRAUD_ANALYSIS = 'FRAUD_ANALYSIS',
  PROCESSING_TIME = 'PROCESSING_TIME',
  EMPLOYER_LISTING = 'EMPLOYER_LISTING',
}

export enum ReportFormat {
  PDF = 'PDF',
  CSV = 'CSV',
  EXCEL = 'EXCEL',
}

export interface Communication {
  id: string;
  recipientId: string;
  recipientName: string;
  recipientEmail?: string;
  recipientPhone?: string;
  channel: CommunicationChannel;
  templateId?: string;
  subject?: string;
  message: string;
  sentBy: string;
  sentDate: string;
  status: CommunicationStatus;
  errorMessage?: string;
}

export enum CommunicationChannel {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  SYSTEM_NOTIFICATION = 'SYSTEM_NOTIFICATION',
}

export enum CommunicationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
}

export interface WorkQueueItem {
  id: string;
  caseId: string;
  queueType: WorkQueueType;
  priority: CasePriority;
  assignedTo?: string;
  claimedBy?: string;
  claimedDate?: string;
  createdDate: string;
  slaDeadline?: string;
}

export enum WorkQueueType {
  VERIFICATION = 'VERIFICATION',
  APPROVAL = 'APPROVAL',
  FRAUD_REVIEW = 'FRAUD_REVIEW',
  QA_REVIEW = 'QA_REVIEW',
  ESCALATION = 'ESCALATION',
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: AuditAction;
  entityType: string;
  entityId: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  timestamp: string;
  result: 'SUCCESS' | 'FAILURE';
  errorMessage?: string;
}

export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  VIEW = 'VIEW',
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  ESCALATE = 'ESCALATE',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
}

// Form types
export interface LoginFormData {
  username: string;
  password: string;
  captcha?: string;
  realm: string;
}

export interface EmployerSearchFilters {
  uifNumber?: string;
  registrationNumber?: string;
  tradingName?: string;
  employerType?: EmployerType;
  status?: string;
  verificationStatus?: VerificationStatus;
  page?: number;
  size?: number;
}

export interface CaseSearchFilters {
  caseNumber?: string;
  type?: CaseType;
  status?: CaseStatus;
  priority?: CasePriority;
  assignedTo?: string;
  dateFrom?: string;
  dateTo?: string;
  employerName?: string;
  page?: number;
  size?: number;
}

export interface ReportFilters {
  reportType: ReportType;
  format: ReportFormat;
  dateFrom?: string;
  dateTo?: string;
  employerType?: EmployerType;
  status?: CaseStatus;
  additionalParams?: Record<string, any>;
}
