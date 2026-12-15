import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reportCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationCovered: {
      displayName: 'AssociationCovered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    topicBreakdownJson: {
      displayName: 'TopicBreakdownJson';
      multiplicity: false;
      nullable: false;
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
   * Generate a bounded coverage report entry summarising entry-count, association-covered status, and topic breakdown for the current catalog state.
   */
  export interface Params {
    readonly associationCovered: ActionParam.PrimitiveType<'boolean'>;

    readonly coverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly topicBreakdownJson: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a bounded coverage report entry summarising entry-count, association-covered status, and topic breakdown for the current catalog state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reportCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reportCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a bounded coverage report entry summarising entry-count, association-covered status, and topic breakdown for the current catalog state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} associationCovered
 * @param {ActionParam.PrimitiveType<"double">} [coverageRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} topicBreakdownJson
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reportCoverage extends ActionDefinition<reportCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reportCoverage';
    description: 'Generate a bounded coverage report entry summarising entry-count, association-covered status, and topic breakdown for the current catalog state.';
    displayName: 'Report Coverage';
    modifiedEntities: {
      CoverageEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: reportCoverage.ParamsDefinition;
    rid: 'ri.action.report-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'report-coverage';

    signatures: reportCoverage.Signatures;
  };
  apiName: 'reportCoverage';
  type: 'action';
  unsanitizedApiName: 'report-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const reportCoverage: reportCoverage = {
  apiName: 'reportCoverage',
  type: 'action',
  unsanitizedApiName: 'report-coverage',
  osdkMetadata: $osdkMetadata,
};
