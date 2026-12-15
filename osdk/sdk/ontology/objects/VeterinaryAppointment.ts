import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CamelidHerdRecord } from './CamelidHerdRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VeterinaryAppointment {
  export type PropertyKeys =
    | 'appointmentId'
    | 'costEstimateUsd'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'herdRecordId'
    | 'isCompleted'
    | 'purpose'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'veterinarianName';

  export interface Links {
    readonly herdRecord: $SingleLinkAccessor<CamelidHerdRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppointmentId'
     */
    readonly appointmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CostEstimateUsd'
     */
    readonly costEstimateUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdRecordId'
     */
    readonly herdRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VeterinarianName'
     */
    readonly veterinarianName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VeterinaryAppointment, VeterinaryAppointment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VeterinaryAppointment.Props = keyof VeterinaryAppointment.Props,
  > = $Osdk.Instance<VeterinaryAppointment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VeterinaryAppointment.Props = keyof VeterinaryAppointment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VeterinaryAppointment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VeterinaryAppointment';
  primaryKeyApiName: 'appointmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VeterinaryAppointment.ObjectSet;
    props: VeterinaryAppointment.Props;
    linksType: VeterinaryAppointment.Links;
    strictProps: VeterinaryAppointment.StrictProps;
    requiredProps: 'appointmentId';
    apiName: 'VeterinaryAppointment';
    description: 'A scheduled veterinary visit for health checks, vaccinations, or treatment of camelids.';
    displayName: 'Veterinary Appointment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      herdRecord: $ObjectMetadata.Link<CamelidHerdRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appointmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppointmentId'
       */
      appointmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CostEstimateUsd'
       */
      costEstimateUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdRecordId'
       */
      herdRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VeterinarianName'
       */
      veterinarianName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VeterinaryAppointment';
    status: 'ACTIVE';
    titleProperty: 'appointmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const VeterinaryAppointment = {
  type: 'object',
  apiName: 'VeterinaryAppointment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appointmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VeterinaryAppointment',
  },
} satisfies VeterinaryAppointment & { internalDoNotUseMetadata: { rid: string } } as VeterinaryAppointment;
