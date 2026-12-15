import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkFederationNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationAbbr: {
      displayName: 'AssociationAbbr';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedAt: {
      displayName: 'LinkedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repoSlug: {
      displayName: 'RepoSlug';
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
   * Establish a federation link between this CAAM node and a peer association node in the cloud-itonami compliance-fact federation.
   */
  export interface Params {
    readonly associationAbbr: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly isPrimary?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establish a federation link between this CAAM node and a peer association node in the cloud-itonami compliance-fact federation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkFederationNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkFederationNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establish a federation link between this CAAM node and a peer association node in the cloud-itonami compliance-fact federation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associationAbbr
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrimary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [linkedAt]
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkFederationNode extends ActionDefinition<linkFederationNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkFederationNode';
    description: 'Establish a federation link between this CAAM node and a peer association node in the cloud-itonami compliance-fact federation.';
    displayName: 'Link Federation Node';
    modifiedEntities: {
      FederationNode: {
        created: true;
        modified: false;
      };
    };
    parameters: linkFederationNode.ParamsDefinition;
    rid: 'ri.action.link-federation-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-federation-node';

    signatures: linkFederationNode.Signatures;
  };
  apiName: 'linkFederationNode';
  type: 'action';
  unsanitizedApiName: 'link-federation-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkFederationNode: linkFederationNode = {
  apiName: 'linkFederationNode',
  type: 'action',
  unsanitizedApiName: 'link-federation-node',
  osdkMetadata: $osdkMetadata,
};
