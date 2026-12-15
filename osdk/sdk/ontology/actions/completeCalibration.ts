import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeCalibration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benchCode: {
      displayName: 'BenchCode';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCalibrationDate: {
      displayName: 'LastCalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceIntervalDays: {
      displayName: 'MaintenanceIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Update the last calibration date and operational status of a test bench.
   */
  export interface Params {
    readonly benchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCalibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the last calibration date and operational status of a test bench.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeCalibration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeCalibration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the last calibration date and operational status of a test bench.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibrationDate
 * @param {ActionParam.PrimitiveType<"integer">} [maintenanceIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeCalibration extends ActionDefinition<completeCalibration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeCalibration';
    description: 'Update the last calibration date and operational status of a test bench.';
    displayName: 'Complete Calibration Verification';
    modifiedEntities: {
      CalibrationTestBench: {
        created: true;
        modified: false;
      };
    };
    parameters: completeCalibration.ParamsDefinition;
    rid: 'ri.action.complete-calibration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-calibration';

    signatures: completeCalibration.Signatures;
  };
  apiName: 'completeCalibration';
  type: 'action';
  unsanitizedApiName: 'complete-calibration';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeCalibration: completeCalibration = {
  apiName: 'completeCalibration',
  type: 'action',
  unsanitizedApiName: 'complete-calibration',
  osdkMetadata: $osdkMetadata,
};
