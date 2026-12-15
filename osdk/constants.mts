export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-2910-chn-caam" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-29-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.caamautomotiverulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc2910ChnCa" as const;
export const ONTOLOGY_DISPLAY_NAME = "CAAM Motor Vehicle Manufacturing Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference ontology cataloguing the self-regulatory rules published by the China Association of Automobile Manufacturers (CAAM) for ISIC 2910 motor vehicle manufacturing, with bounded coverag" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/caam-automotive-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "AssociationMember": "entityId",
  "CoverageEntry": "entityId",
  "AuditLedgerEntry": "entityId",
  "TopicCategory": "entityId",
  "FederationNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-rule-catalog": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "report-coverage": {
    "objectType": "CoverageEntry",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-member": {
    "objectType": "AssociationMember",
    "primaryKey": "entityId"
  },
  "link-federation-node": {
    "objectType": "FederationNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
