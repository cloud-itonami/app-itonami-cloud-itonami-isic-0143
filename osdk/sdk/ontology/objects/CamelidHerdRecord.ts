import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CamelidFacility } from './CamelidFacility.js';
import type { VeterinaryAppointment } from './VeterinaryAppointment.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace CamelidHerdRecord {
  export type PropertyKeys =
    | 'averageWeightKg'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fiberYieldKgPerYear'
    | 'governanceStatus'
    | 'herdRecordId'
    | 'isQuarantined'
    | 'lastHealthCheckDate'
    | 'populationCount'
    | 'species'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorDecisions: GovernorDecision.ObjectSet;
    readonly herdRecords: CamelidFacility.ObjectSet;
    readonly veterinaryAppointments: VeterinaryAppointment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AverageWeightKg'
     */
    readonly averageWeightKg: $PropType['double'] | undefined;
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
     *   display name: 'FiberYieldKgPerYear'
     */
    readonly fiberYieldKgPerYear: $PropType['double'] | undefined;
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
    readonly herdRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsQuarantined'
     */
    readonly isQuarantined: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckDate'
     */
    readonly lastHealthCheckDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationCount'
     */
    readonly populationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Species'
     */
    readonly species: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CamelidHerdRecord, CamelidHerdRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CamelidHerdRecord.Props = keyof CamelidHerdRecord.Props,
  > = $Osdk.Instance<CamelidHerdRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CamelidHerdRecord.Props = keyof CamelidHerdRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CamelidHerdRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CamelidHerdRecord';
  primaryKeyApiName: 'herdRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CamelidHerdRecord.ObjectSet;
    props: CamelidHerdRecord.Props;
    linksType: CamelidHerdRecord.Links;
    strictProps: CamelidHerdRecord.StrictProps;
    requiredProps: 'herdRecordId';
    apiName: 'CamelidHerdRecord';
    description: 'A record tracking a herd of camels, llamas, or alpacas including population counts, weight logs, and fiber-yield data.';
    displayName: 'Camelid Herd Record';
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
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
      herdRecords: $ObjectMetadata.Link<CamelidFacility, true>;
      veterinaryAppointments: $ObjectMetadata.Link<VeterinaryAppointment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'herdRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AverageWeightKg'
       */
      averageWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FiberYieldKgPerYear'
       */
      fiberYieldKgPerYear: $PropertyDef<'double', 'nullable', 'single'>;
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
      herdRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsQuarantined'
       */
      isQuarantined: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckDate'
       */
      lastHealthCheckDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationCount'
       */
      populationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Species'
       */
      species: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.CamelidHerdRecord';
    status: 'ACTIVE';
    titleProperty: 'herdRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const CamelidHerdRecord = {
  type: 'object',
  apiName: 'CamelidHerdRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'herdRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CamelidHerdRecord',
  },
} satisfies CamelidHerdRecord & { internalDoNotUseMetadata: { rid: string } } as CamelidHerdRecord;
