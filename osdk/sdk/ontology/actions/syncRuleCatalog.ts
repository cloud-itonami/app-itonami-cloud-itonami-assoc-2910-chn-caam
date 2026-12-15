import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncRuleCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitleEn: {
      displayName: 'RuleTitleEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitleZh: {
      displayName: 'RuleTitleZh';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topicCategory: {
      displayName: 'TopicCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Synchronise the latest set of CAAM self-regulatory rules from the authoritative source into the catalog, creating or updating RegulatoryRule records.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitleEn: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitleZh: ActionParam.PrimitiveType<'string'>;

    readonly topicCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronise the latest set of CAAM self-regulatory rules from the authoritative source into the catalog, creating or updating RegulatoryRule records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncRuleCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncRuleCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronise the latest set of CAAM self-regulatory rules from the authoritative source into the catalog, creating or updating RegulatoryRule records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"string">} ruleTitleEn
 * @param {ActionParam.PrimitiveType<"string">} ruleTitleZh
 * @param {ActionParam.PrimitiveType<"string">} [topicCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncRuleCatalog extends ActionDefinition<syncRuleCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncRuleCatalog';
    description: 'Synchronise the latest set of CAAM self-regulatory rules from the authoritative source into the catalog, creating or updating RegulatoryRule records.';
    displayName: 'Sync Rule Catalog';
    modifiedEntities: {
      RegulatoryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: syncRuleCatalog.ParamsDefinition;
    rid: 'ri.action.sync-rule-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-rule-catalog';

    signatures: syncRuleCatalog.Signatures;
  };
  apiName: 'syncRuleCatalog';
  type: 'action';
  unsanitizedApiName: 'sync-rule-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncRuleCatalog: syncRuleCatalog = {
  apiName: 'syncRuleCatalog',
  type: 'action',
  unsanitizedApiName: 'sync-rule-catalog',
  osdkMetadata: $osdkMetadata,
};
