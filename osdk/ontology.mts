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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-2910-chn-caam under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A single self-regulatory rule or standard published by CAAM covering motor vehicle manufacturing compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitleZh: str(),
    ruleTitleEn: str(),
    topicCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An enterprise or organisation that holds membership in CAAM and is subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNameZh: str(),
    memberNameEn: str(),
    membershipTier: str(),
    joinedDate: ts(),
    isCompliant: bool(),
    vehicleProductionVolume: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageEntry = defineObject({
  apiName: "CoverageEntry",
  displayName: "Coverage Entry",
  pluralDisplayName: "Coverage Entrys",
  description: "A bounded coverage report entry tracking how many rules are catalogued, which topics are covered, and whether a given member is addressed by a rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryCount: int(),
    associationCovered: bool(),
    topicBreakdownJson: str(),
    lastSyncedAt: ts(),
    coverageRatio: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a change or read operation against the rule catalog for transparency and traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopicCategory = defineObject({
  apiName: "TopicCategory",
  displayName: "Topic Category",
  pluralDisplayName: "Topic Categorys",
  description: "A high-level classification bucket used to organise CAAM self-regulatory rules by subject matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryLabelZh: str(),
    categoryLabelEn: str(),
    sortOrder: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationNode = defineObject({
  apiName: "FederationNode",
  displayName: "Federation Node",
  pluralDisplayName: "Federation Nodes",
  description: "A node in the cloud-itonami compliance-fact federation representing a peer association repository aligned to ISIC 2910.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    iso3166Code: str(),
    associationAbbr: str(),
    linkedAt: ts(),
    isPrimary: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleBelongsToTopic = defineLink({
  apiName: "ruleBelongsToTopic",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopicCategory,
    metadata: {
      apiName: "topic",
      displayName: "topic",
      pluralDisplayName: "topic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageEntryTracksRules = defineLink({
  apiName: "coverageEntryTracksRules",
  one: {
    object: objCoverageEntry,
    metadata: {
      apiName: "cataloguedRules",
      displayName: "cataloguedRules",
      pluralDisplayName: "cataloguedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "coverageEntry",
      displayName: "coverageEntry",
      pluralDisplayName: "coverageEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesRule = defineLink({
  apiName: "auditEntryReferencesRule",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedRules",
      displayName: "referencedRules",
      pluralDisplayName: "referencedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncRuleCatalog = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "sync-rule-catalog",
  displayName: "Sync Rule Catalog",
  description: "Synchronise the latest set of CAAM self-regulatory rules from the authoritative source into the catalog, creating or updating RegulatoryRule records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitleZh: reqStr(),
    ruleTitleEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportCoverage = defineCreateObjectAction({
  objectType: objCoverageEntry,
  apiName: "report-coverage",
  displayName: "Report Coverage",
  description: "Generate a bounded coverage report entry summarising entry-count, association-covered status, and topic breakdown for the current catalog state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryCount: reqInt(),
    associationCovered: reqBool(),
    topicBreakdownJson: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable audit ledger entry capturing an operation against the rule catalog with payload hash for integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-member",
  displayName: "Register Member",
  description: "Register or update an association member record reflecting current CAAM membership status and production volume.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNameZh: reqStr(),
    memberNameEn: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkFederationNode = defineCreateObjectAction({
  objectType: objFederationNode,
  apiName: "link-federation-node",
  displayName: "Link Federation Node",
  description: "Establish a federation link between this CAAM node and a peer association node in the cloud-itonami compliance-fact federation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoSlug: reqStr(),
    iso3166Code: reqStr(),
    associationAbbr: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
