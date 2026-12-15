import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHerdHealthCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    averageWeightKg: {
      displayName: 'AverageWeightKg';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fiberYieldKgPerYear: {
      displayName: 'FiberYieldKgPerYear';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdRecordId: {
      displayName: 'HerdRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isQuarantined: {
      displayName: 'IsQuarantined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHealthCheckDate: {
      displayName: 'LastHealthCheckDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    populationCount: {
      displayName: 'PopulationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    species: {
      displayName: 'Species';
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
   * Records a new health check for a camelid herd, updating the lastHealthCheckDate and population metrics.
   */
  export interface Params {
    readonly averageWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiberYieldKgPerYear?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdRecordId: ActionParam.PrimitiveType<'string'>;

    readonly isQuarantined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHealthCheckDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly populationCount: ActionParam.PrimitiveType<'integer'>;

    readonly species: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new health check for a camelid herd, updating the lastHealthCheckDate and population metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHerdHealthCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHerdHealthCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new health check for a camelid herd, updating the lastHealthCheckDate and population metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} averageWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fiberYieldKgPerYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} herdRecordId
 * @param {ActionParam.PrimitiveType<"boolean">} [isQuarantined]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheckDate]
 * @param {ActionParam.PrimitiveType<"integer">} populationCount
 * @param {ActionParam.PrimitiveType<"string">} species
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHerdHealthCheck extends ActionDefinition<logHerdHealthCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHerdHealthCheck';
    description: 'Records a new health check for a camelid herd, updating the lastHealthCheckDate and population metrics.';
    displayName: 'Log Herd Health Check';
    modifiedEntities: {
      CamelidHerdRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHerdHealthCheck.ParamsDefinition;
    rid: 'ri.action.log-herd-health-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-herd-health-check';

    signatures: logHerdHealthCheck.Signatures;
  };
  apiName: 'logHerdHealthCheck';
  type: 'action';
  unsanitizedApiName: 'log-herd-health-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHerdHealthCheck: logHerdHealthCheck = {
  apiName: 'logHerdHealthCheck',
  type: 'action',
  unsanitizedApiName: 'log-herd-health-check',
  osdkMetadata: $osdkMetadata,
};
