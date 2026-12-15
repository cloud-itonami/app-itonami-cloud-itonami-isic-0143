import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVeterinaryVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentId: {
      displayName: 'AppointmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costEstimateUsd: {
      displayName: 'CostEstimateUsd';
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
    herdRecordId: {
      displayName: 'HerdRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    purpose: {
      displayName: 'Purpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    veterinarianName: {
      displayName: 'VeterinarianName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new veterinary appointment linked to a herd record for vaccination, treatment, or routine inspection.
   */
  export interface Params {
    readonly appointmentId: ActionParam.PrimitiveType<'string'>;

    readonly costEstimateUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly purpose: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly veterinarianName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new veterinary appointment linked to a herd record for vaccination, treatment, or routine inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVeterinaryVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVeterinaryVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new veterinary appointment linked to a herd record for vaccination, treatment, or routine inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appointmentId
 * @param {ActionParam.PrimitiveType<"double">} [costEstimateUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [herdRecordId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} purpose
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} veterinarianName
 */
export interface scheduleVeterinaryVisit extends ActionDefinition<scheduleVeterinaryVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVeterinaryVisit';
    description: 'Creates a new veterinary appointment linked to a herd record for vaccination, treatment, or routine inspection.';
    displayName: 'Schedule Veterinary Visit';
    modifiedEntities: {
      VeterinaryAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVeterinaryVisit.ParamsDefinition;
    rid: 'ri.action.schedule-veterinary-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-veterinary-visit';

    signatures: scheduleVeterinaryVisit.Signatures;
  };
  apiName: 'scheduleVeterinaryVisit';
  type: 'action';
  unsanitizedApiName: 'schedule-veterinary-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVeterinaryVisit: scheduleVeterinaryVisit = {
  apiName: 'scheduleVeterinaryVisit',
  type: 'action',
  unsanitizedApiName: 'schedule-veterinary-visit',
  osdkMetadata: $osdkMetadata,
};
