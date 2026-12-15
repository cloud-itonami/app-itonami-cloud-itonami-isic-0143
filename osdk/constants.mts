export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0143" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.camelidraisingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0143" as const;
export const ONTOLOGY_DISPLAY_NAME = "Camelid-Raising Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev. 4 0143 (Raising of camels and camelids) covering herd records, facility management, veterinary scheduling, supply procurement, and governor-gated operational decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/camelid-raising-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CamelidHerdRecord": "herdRecordId",
  "CamelidFacility": "facilityId",
  "VeterinaryAppointment": "appointmentId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId",
  "HerdOperationPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "log-herd-health-check": {
    "objectType": "CamelidHerdRecord",
    "primaryKey": "herdRecordId"
  },
  "schedule-veterinary-visit": {
    "objectType": "VeterinaryAppointment",
    "primaryKey": "appointmentId"
  },
  "submit-supply-order": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "advance-operation-phase": {
    "objectType": "HerdOperationPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
