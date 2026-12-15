import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0143 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCamelidHerdRecord = defineObject({
  apiName: "CamelidHerdRecord",
  displayName: "Camelid Herd Record",
  pluralDisplayName: "Camelid Herd Records",
  description: "A record tracking a herd of camels, llamas, or alpacas including population counts, weight logs, and fiber-yield data.",
  primaryKeyPropertyApiName: "herdRecordId",
  titlePropertyApiName: "herdRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdRecordId: str(),
    species: str(),
    populationCount: int(),
    averageWeightKg: dbl(),
    fiberYieldKgPerYear: dbl(),
    lastHealthCheckDate: ts(),
    isQuarantined: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCamelidFacility = defineObject({
  apiName: "CamelidFacility",
  displayName: "Camelid Facility",
  pluralDisplayName: "Camelid Facilitys",
  description: "A physical facility (pen, pasture, barn) where camelids are housed or grazed.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    capacity: int(),
    currentOccupancy: int(),
    lastInspectionDate: ts(),
    isOperational: bool(),
    herdRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeterinaryAppointment = defineObject({
  apiName: "VeterinaryAppointment",
  displayName: "Veterinary Appointment",
  pluralDisplayName: "Veterinary Appointments",
  description: "A scheduled veterinary visit for health checks, vaccinations, or treatment of camelids.",
  primaryKeyPropertyApiName: "appointmentId",
  titlePropertyApiName: "appointmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appointmentId: str(),
    scheduledDate: ts(),
    purpose: str(),
    veterinarianName: str(),
    isCompleted: bool(),
    costEstimateUsd: dbl(),
    herdRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement order for feed, bedding, medical supplies, or equipment needed for camelid operations.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCostUsd: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An append-only audit-ledger entry recording a governor decision (commit, escalate, or hold) on an operational action.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    governorActorId: str(),
    isEscalatedToHuman: bool(),
    herdRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHerdOperationPhase = defineObject({
  apiName: "HerdOperationPhase",
  displayName: "Herd Operation Phase",
  pluralDisplayName: "Herd Operation Phases",
  description: "A phase in the camelid-raising operational workflow (advise, govern, phase-gate, commit/escalate/hold).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    sequenceOrder: int(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHerdRecordHousedAtFacility = defineLink({
  apiName: "herdRecordHousedAtFacility",
  one: {
    object: objCamelidHerdRecord,
    metadata: {
      apiName: "herdRecords",
      displayName: "herdRecords",
      pluralDisplayName: "herdRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCamelidFacility,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdRecordId",
});

export const linkHerdRecordHasVeterinaryAppointment = defineLink({
  apiName: "herdRecordHasVeterinaryAppointment",
  one: {
    object: objCamelidHerdRecord,
    metadata: {
      apiName: "veterinaryAppointments",
      displayName: "veterinaryAppointments",
      pluralDisplayName: "veterinaryAppointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVeterinaryAppointment,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdRecordId",
});

export const linkFacilityRequiresSupplyProcurement = defineLink({
  apiName: "facilityRequiresSupplyProcurement",
  one: {
    object: objCamelidFacility,
    metadata: {
      apiName: "supplyProcurements",
      displayName: "supplyProcurements",
      pluralDisplayName: "supplyProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkGovernorDecisionGovernsOperationPhase = defineLink({
  apiName: "governorDecisionGovernsOperationPhase",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHerdOperationPhase,
    metadata: {
      apiName: "operationPhase",
      displayName: "operationPhase",
      pluralDisplayName: "operationPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkHerdRecordSubjectToGovernorDecision = defineLink({
  apiName: "herdRecordSubjectToGovernorDecision",
  one: {
    object: objCamelidHerdRecord,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdRecordId",
});

export const actionLogHerdHealthCheck = defineCreateObjectAction({
  objectType: objCamelidHerdRecord,
  apiName: "log-herd-health-check",
  displayName: "Log Herd Health Check",
  description: "Records a new health check for a camelid herd, updating the lastHealthCheckDate and population metrics.",
  status: "active",
  parameterConfiguration: {
    herdRecordId: reqStr(),
    species: reqStr(),
    populationCount: reqInt(),
    averageWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVeterinaryVisit = defineCreateObjectAction({
  objectType: objVeterinaryAppointment,
  apiName: "schedule-veterinary-visit",
  displayName: "Schedule Veterinary Visit",
  description: "Creates a new veterinary appointment linked to a herd record for vaccination, treatment, or routine inspection.",
  status: "active",
  parameterConfiguration: {
    appointmentId: reqStr(),
    scheduledDate: reqTs(),
    purpose: reqStr(),
    veterinarianName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Submits a new procurement order for feed, bedding, or medical supplies needed by a facility.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends a new decision entry (commit, escalate, or hold) to the audit ledger for an operational action.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOperationPhase = defineCreateObjectAction({
  objectType: objHerdOperationPhase,
  apiName: "advance-operation-phase",
  displayName: "Advance Operation Phase",
  description: "Marks the current operation phase as completed and transitions to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
