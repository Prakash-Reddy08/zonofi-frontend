// @ts-nocheck
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type Scalars = {
  Boolean: boolean;
  Float: number;
  Int: number;
  String: string;
  date: any;
  json: any;
  jsonb: any;
  numeric: any;
  timestamp: any;
  timestamptz: any;
  uuid: any;
};

/** ordering argument of a cursor */
export type cursor_ordering = 'ASC' | 'DESC';

/** columns and relationships of "customer_scheme_contribution" */
export interface customer_scheme_contribution {
  company_name: Scalars['String'] | null;
  contribution: Scalars['numeric'];
  contribution_sku: Scalars['Int'];
  created_at: Scalars['timestamp'] | null;
  customer_id: Scalars['String'];
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'];
  scheme_id: Scalars['uuid'];
  /** An object relationship */
  turnover_scheme: turnover_scheme;
  workspaceId: Scalars['String'];
  __typename: 'customer_scheme_contribution';
}

/** aggregated selection of "customer_scheme_contribution" */
export interface customer_scheme_contribution_aggregate {
  aggregate: customer_scheme_contribution_aggregate_fields | null;
  nodes: customer_scheme_contribution[];
  __typename: 'customer_scheme_contribution_aggregate';
}

/** aggregate fields of "customer_scheme_contribution" */
export interface customer_scheme_contribution_aggregate_fields {
  avg: customer_scheme_contribution_avg_fields | null;
  count: Scalars['Int'];
  max: customer_scheme_contribution_max_fields | null;
  min: customer_scheme_contribution_min_fields | null;
  stddev: customer_scheme_contribution_stddev_fields | null;
  stddev_pop: customer_scheme_contribution_stddev_pop_fields | null;
  stddev_samp: customer_scheme_contribution_stddev_samp_fields | null;
  sum: customer_scheme_contribution_sum_fields | null;
  var_pop: customer_scheme_contribution_var_pop_fields | null;
  var_samp: customer_scheme_contribution_var_samp_fields | null;
  variance: customer_scheme_contribution_variance_fields | null;
  __typename: 'customer_scheme_contribution_aggregate_fields';
}

/** aggregate avg on columns */
export interface customer_scheme_contribution_avg_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_avg_fields';
}

/** unique or primary key constraints on table "customer_scheme_contribution" */
export type customer_scheme_contribution_constraint =
  | 'customer_contribution_pkey'
  | 'customer_contribution_scheme_id_customer_id_workspaceId_key';

/** aggregate max on columns */
export interface customer_scheme_contribution_max_fields {
  company_name: Scalars['String'] | null;
  contribution: Scalars['numeric'] | null;
  contribution_sku: Scalars['Int'] | null;
  created_at: Scalars['timestamp'] | null;
  customer_id: Scalars['String'] | null;
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  scheme_id: Scalars['uuid'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'customer_scheme_contribution_max_fields';
}

/** aggregate min on columns */
export interface customer_scheme_contribution_min_fields {
  company_name: Scalars['String'] | null;
  contribution: Scalars['numeric'] | null;
  contribution_sku: Scalars['Int'] | null;
  created_at: Scalars['timestamp'] | null;
  customer_id: Scalars['String'] | null;
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  scheme_id: Scalars['uuid'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'customer_scheme_contribution_min_fields';
}

/** response of any mutation on the table "customer_scheme_contribution" */
export interface customer_scheme_contribution_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: customer_scheme_contribution[];
  __typename: 'customer_scheme_contribution_mutation_response';
}

/** select columns of table "customer_scheme_contribution" */
export type customer_scheme_contribution_select_column =
  | 'company_name'
  | 'contribution'
  | 'contribution_sku'
  | 'created_at'
  | 'customer_id'
  | 'customer_name'
  | 'id'
  | 'scheme_id'
  | 'workspaceId';

/** aggregate stddev on columns */
export interface customer_scheme_contribution_stddev_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface customer_scheme_contribution_stddev_pop_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface customer_scheme_contribution_stddev_samp_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface customer_scheme_contribution_sum_fields {
  contribution: Scalars['numeric'] | null;
  contribution_sku: Scalars['Int'] | null;
  __typename: 'customer_scheme_contribution_sum_fields';
}

/** update columns of table "customer_scheme_contribution" */
export type customer_scheme_contribution_update_column =
  | 'company_name'
  | 'contribution'
  | 'contribution_sku'
  | 'created_at'
  | 'customer_id'
  | 'customer_name'
  | 'id'
  | 'scheme_id'
  | 'workspaceId';

/** aggregate var_pop on columns */
export interface customer_scheme_contribution_var_pop_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface customer_scheme_contribution_var_samp_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_var_samp_fields';
}

/** aggregate variance on columns */
export interface customer_scheme_contribution_variance_fields {
  contribution: Scalars['Float'] | null;
  contribution_sku: Scalars['Float'] | null;
  __typename: 'customer_scheme_contribution_variance_fields';
}

/** columns and relationships of "invoice_line_validation_status" */
export interface invoice_line_validation_status {
  id: Scalars['uuid'];
  is_resolved: Scalars['Boolean'] | null;
  line_id: Scalars['uuid'] | null;
  /** An object relationship */
  turnover_invoice_line_validation_status: turnover_invoice_line_validation_status | null;
  validation_status: turnover_invoice_line_validation_status_enum;
  __typename: 'invoice_line_validation_status';
}

/** aggregated selection of "invoice_line_validation_status" */
export interface invoice_line_validation_status_aggregate {
  aggregate: invoice_line_validation_status_aggregate_fields | null;
  nodes: invoice_line_validation_status[];
  __typename: 'invoice_line_validation_status_aggregate';
}

/** aggregate fields of "invoice_line_validation_status" */
export interface invoice_line_validation_status_aggregate_fields {
  count: Scalars['Int'];
  max: invoice_line_validation_status_max_fields | null;
  min: invoice_line_validation_status_min_fields | null;
  __typename: 'invoice_line_validation_status_aggregate_fields';
}

/** unique or primary key constraints on table "invoice_line_validation_status" */
export type invoice_line_validation_status_constraint =
  'invoice_line_validation_status_pkey';

/** aggregate max on columns */
export interface invoice_line_validation_status_max_fields {
  id: Scalars['uuid'] | null;
  line_id: Scalars['uuid'] | null;
  __typename: 'invoice_line_validation_status_max_fields';
}

/** aggregate min on columns */
export interface invoice_line_validation_status_min_fields {
  id: Scalars['uuid'] | null;
  line_id: Scalars['uuid'] | null;
  __typename: 'invoice_line_validation_status_min_fields';
}

/** response of any mutation on the table "invoice_line_validation_status" */
export interface invoice_line_validation_status_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: invoice_line_validation_status[];
  __typename: 'invoice_line_validation_status_mutation_response';
}

/** select columns of table "invoice_line_validation_status" */
export type invoice_line_validation_status_select_column =
  | 'id'
  | 'is_resolved'
  | 'line_id'
  | 'validation_status';

/** select "invoice_line_validation_status_aggregate_bool_exp_bool_and_arguments_columns" columns of table "invoice_line_validation_status" */
export type invoice_line_validation_status_select_column_invoice_line_validation_status_aggregate_bool_exp_bool_and_arguments_columns =
  'is_resolved';

/** select "invoice_line_validation_status_aggregate_bool_exp_bool_or_arguments_columns" columns of table "invoice_line_validation_status" */
export type invoice_line_validation_status_select_column_invoice_line_validation_status_aggregate_bool_exp_bool_or_arguments_columns =
  'is_resolved';

/** update columns of table "invoice_line_validation_status" */
export type invoice_line_validation_status_update_column =
  | 'id'
  | 'is_resolved'
  | 'line_id'
  | 'validation_status';

/** columns and relationships of "invoice_validation_status" */
export interface invoice_validation_status {
  id: Scalars['uuid'];
  invoice_id: Scalars['uuid'] | null;
  is_resolved: Scalars['Boolean'] | null;
  /** An object relationship */
  turnover_invoice_validation_status: turnover_invoice_validation_status;
  /** An object relationship */
  turnoverinvoice: turnoverinvoice | null;
  validation_status: turnover_invoice_validation_status_enum;
  __typename: 'invoice_validation_status';
}

/** aggregated selection of "invoice_validation_status" */
export interface invoice_validation_status_aggregate {
  aggregate: invoice_validation_status_aggregate_fields | null;
  nodes: invoice_validation_status[];
  __typename: 'invoice_validation_status_aggregate';
}

/** aggregate fields of "invoice_validation_status" */
export interface invoice_validation_status_aggregate_fields {
  count: Scalars['Int'];
  max: invoice_validation_status_max_fields | null;
  min: invoice_validation_status_min_fields | null;
  __typename: 'invoice_validation_status_aggregate_fields';
}

/** unique or primary key constraints on table "invoice_validation_status" */
export type invoice_validation_status_constraint =
  'invoice_validation_status_pkey';

/** aggregate max on columns */
export interface invoice_validation_status_max_fields {
  id: Scalars['uuid'] | null;
  invoice_id: Scalars['uuid'] | null;
  __typename: 'invoice_validation_status_max_fields';
}

/** aggregate min on columns */
export interface invoice_validation_status_min_fields {
  id: Scalars['uuid'] | null;
  invoice_id: Scalars['uuid'] | null;
  __typename: 'invoice_validation_status_min_fields';
}

/** response of any mutation on the table "invoice_validation_status" */
export interface invoice_validation_status_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: invoice_validation_status[];
  __typename: 'invoice_validation_status_mutation_response';
}

/** select columns of table "invoice_validation_status" */
export type invoice_validation_status_select_column =
  | 'id'
  | 'invoice_id'
  | 'is_resolved'
  | 'validation_status';

/** select "invoice_validation_status_aggregate_bool_exp_bool_and_arguments_columns" columns of table "invoice_validation_status" */
export type invoice_validation_status_select_column_invoice_validation_status_aggregate_bool_exp_bool_and_arguments_columns =
  'is_resolved';

/** select "invoice_validation_status_aggregate_bool_exp_bool_or_arguments_columns" columns of table "invoice_validation_status" */
export type invoice_validation_status_select_column_invoice_validation_status_aggregate_bool_exp_bool_or_arguments_columns =
  'is_resolved';

/** update columns of table "invoice_validation_status" */
export type invoice_validation_status_update_column =
  | 'id'
  | 'invoice_id'
  | 'is_resolved'
  | 'validation_status';

/** mutation root */
export interface mutation_root {
  /** delete data from the table: "customer_scheme_contribution" */
  delete_customer_scheme_contribution: customer_scheme_contribution_mutation_response | null;
  /** delete single row from the table: "customer_scheme_contribution" */
  delete_customer_scheme_contribution_by_pk: customer_scheme_contribution | null;
  /** delete data from the table: "invoice_line_validation_status" */
  delete_invoice_line_validation_status: invoice_line_validation_status_mutation_response | null;
  /** delete single row from the table: "invoice_line_validation_status" */
  delete_invoice_line_validation_status_by_pk: invoice_line_validation_status | null;
  /** delete data from the table: "invoice_validation_status" */
  delete_invoice_validation_status: invoice_validation_status_mutation_response | null;
  /** delete single row from the table: "invoice_validation_status" */
  delete_invoice_validation_status_by_pk: invoice_validation_status | null;
  /** delete data from the table: "scheme_rule_type" */
  delete_scheme_rule_type: scheme_rule_type_mutation_response | null;
  /** delete single row from the table: "scheme_rule_type" */
  delete_scheme_rule_type_by_pk: scheme_rule_type | null;
  /** delete data from the table: "turnover_customer" */
  delete_turnover_customer: turnover_customer_mutation_response | null;
  /** delete single row from the table: "turnover_customer" */
  delete_turnover_customer_by_pk: turnover_customer | null;
  /** delete data from the table: "turnover_invoice_line_validation_status" */
  delete_turnover_invoice_line_validation_status: turnover_invoice_line_validation_status_mutation_response | null;
  /** delete single row from the table: "turnover_invoice_line_validation_status" */
  delete_turnover_invoice_line_validation_status_by_pk: turnover_invoice_line_validation_status | null;
  /** delete data from the table: "turnover_invoice_validation_status" */
  delete_turnover_invoice_validation_status: turnover_invoice_validation_status_mutation_response | null;
  /** delete single row from the table: "turnover_invoice_validation_status" */
  delete_turnover_invoice_validation_status_by_pk: turnover_invoice_validation_status | null;
  /** delete data from the table: "turnover_scheme" */
  delete_turnover_scheme: turnover_scheme_mutation_response | null;
  /** delete data from the table: "turnover_scheme_actions" */
  delete_turnover_scheme_actions: turnover_scheme_actions_mutation_response | null;
  /** delete single row from the table: "turnover_scheme_actions" */
  delete_turnover_scheme_actions_by_pk: turnover_scheme_actions | null;
  /** delete single row from the table: "turnover_scheme" */
  delete_turnover_scheme_by_pk: turnover_scheme | null;
  /** delete data from the table: "turnover_scheme_slabs" */
  delete_turnover_scheme_slabs: turnover_scheme_slabs_mutation_response | null;
  /** delete single row from the table: "turnover_scheme_slabs" */
  delete_turnover_scheme_slabs_by_pk: turnover_scheme_slabs | null;
  /** delete data from the table: "turnover_scheme_type" */
  delete_turnover_scheme_type: turnover_scheme_type_mutation_response | null;
  /** delete single row from the table: "turnover_scheme_type" */
  delete_turnover_scheme_type_by_pk: turnover_scheme_type | null;
  /** delete data from the table: "turnoverinvoice" */
  delete_turnoverinvoice: turnoverinvoice_mutation_response | null;
  /** delete single row from the table: "turnoverinvoice" */
  delete_turnoverinvoice_by_pk: turnoverinvoice | null;
  /** delete data from the table: "turnoverinvoice_details" */
  delete_turnoverinvoice_details: turnoverinvoice_details_mutation_response | null;
  /** delete single row from the table: "turnoverinvoice_details" */
  delete_turnoverinvoice_details_by_pk: turnoverinvoice_details | null;
  /** delete data from the table: "turnoverinvoice_history" */
  delete_turnoverinvoice_history: turnoverinvoice_history_mutation_response | null;
  /** delete single row from the table: "turnoverinvoice_history" */
  delete_turnoverinvoice_history_by_pk: turnoverinvoice_history | null;
  /** delete data from the table: "turnoverinvoice_line" */
  delete_turnoverinvoice_line: turnoverinvoice_line_mutation_response | null;
  /** delete single row from the table: "turnoverinvoice_line" */
  delete_turnoverinvoice_line_by_pk: turnoverinvoice_line | null;
  /** delete data from the table: "turnoverline_history" */
  delete_turnoverline_history: turnoverline_history_mutation_response | null;
  /** delete single row from the table: "turnoverline_history" */
  delete_turnoverline_history_by_pk: turnoverline_history | null;
  /** insert data into the table: "customer_scheme_contribution" */
  insert_customer_scheme_contribution: customer_scheme_contribution_mutation_response | null;
  /** insert a single row into the table: "customer_scheme_contribution" */
  insert_customer_scheme_contribution_one: customer_scheme_contribution | null;
  /** insert data into the table: "invoice_line_validation_status" */
  insert_invoice_line_validation_status: invoice_line_validation_status_mutation_response | null;
  /** insert a single row into the table: "invoice_line_validation_status" */
  insert_invoice_line_validation_status_one: invoice_line_validation_status | null;
  /** insert data into the table: "invoice_validation_status" */
  insert_invoice_validation_status: invoice_validation_status_mutation_response | null;
  /** insert a single row into the table: "invoice_validation_status" */
  insert_invoice_validation_status_one: invoice_validation_status | null;
  /** insert data into the table: "scheme_rule_type" */
  insert_scheme_rule_type: scheme_rule_type_mutation_response | null;
  /** insert a single row into the table: "scheme_rule_type" */
  insert_scheme_rule_type_one: scheme_rule_type | null;
  /** insert data into the table: "turnover_customer" */
  insert_turnover_customer: turnover_customer_mutation_response | null;
  /** insert a single row into the table: "turnover_customer" */
  insert_turnover_customer_one: turnover_customer | null;
  /** insert data into the table: "turnover_invoice_line_validation_status" */
  insert_turnover_invoice_line_validation_status: turnover_invoice_line_validation_status_mutation_response | null;
  /** insert a single row into the table: "turnover_invoice_line_validation_status" */
  insert_turnover_invoice_line_validation_status_one: turnover_invoice_line_validation_status | null;
  /** insert data into the table: "turnover_invoice_validation_status" */
  insert_turnover_invoice_validation_status: turnover_invoice_validation_status_mutation_response | null;
  /** insert a single row into the table: "turnover_invoice_validation_status" */
  insert_turnover_invoice_validation_status_one: turnover_invoice_validation_status | null;
  /** insert data into the table: "turnover_scheme" */
  insert_turnover_scheme: turnover_scheme_mutation_response | null;
  /** insert data into the table: "turnover_scheme_actions" */
  insert_turnover_scheme_actions: turnover_scheme_actions_mutation_response | null;
  /** insert a single row into the table: "turnover_scheme_actions" */
  insert_turnover_scheme_actions_one: turnover_scheme_actions | null;
  /** insert a single row into the table: "turnover_scheme" */
  insert_turnover_scheme_one: turnover_scheme | null;
  /** insert data into the table: "turnover_scheme_slabs" */
  insert_turnover_scheme_slabs: turnover_scheme_slabs_mutation_response | null;
  /** insert a single row into the table: "turnover_scheme_slabs" */
  insert_turnover_scheme_slabs_one: turnover_scheme_slabs | null;
  /** insert data into the table: "turnover_scheme_type" */
  insert_turnover_scheme_type: turnover_scheme_type_mutation_response | null;
  /** insert a single row into the table: "turnover_scheme_type" */
  insert_turnover_scheme_type_one: turnover_scheme_type | null;
  /** insert data into the table: "turnoverinvoice" */
  insert_turnoverinvoice: turnoverinvoice_mutation_response | null;
  /** insert data into the table: "turnoverinvoice_details" */
  insert_turnoverinvoice_details: turnoverinvoice_details_mutation_response | null;
  /** insert a single row into the table: "turnoverinvoice_details" */
  insert_turnoverinvoice_details_one: turnoverinvoice_details | null;
  /** insert data into the table: "turnoverinvoice_history" */
  insert_turnoverinvoice_history: turnoverinvoice_history_mutation_response | null;
  /** insert a single row into the table: "turnoverinvoice_history" */
  insert_turnoverinvoice_history_one: turnoverinvoice_history | null;
  /** insert data into the table: "turnoverinvoice_line" */
  insert_turnoverinvoice_line: turnoverinvoice_line_mutation_response | null;
  /** insert a single row into the table: "turnoverinvoice_line" */
  insert_turnoverinvoice_line_one: turnoverinvoice_line | null;
  /** insert a single row into the table: "turnoverinvoice" */
  insert_turnoverinvoice_one: turnoverinvoice | null;
  /** insert data into the table: "turnoverline_history" */
  insert_turnoverline_history: turnoverline_history_mutation_response | null;
  /** insert a single row into the table: "turnoverline_history" */
  insert_turnoverline_history_one: turnoverline_history | null;
  /** update data of the table: "customer_scheme_contribution" */
  update_customer_scheme_contribution: customer_scheme_contribution_mutation_response | null;
  /** update single row of the table: "customer_scheme_contribution" */
  update_customer_scheme_contribution_by_pk: customer_scheme_contribution | null;
  /** update multiples rows of table: "customer_scheme_contribution" */
  update_customer_scheme_contribution_many:
    | (customer_scheme_contribution_mutation_response | null)[]
    | null;
  /** update data of the table: "invoice_line_validation_status" */
  update_invoice_line_validation_status: invoice_line_validation_status_mutation_response | null;
  /** update single row of the table: "invoice_line_validation_status" */
  update_invoice_line_validation_status_by_pk: invoice_line_validation_status | null;
  /** update multiples rows of table: "invoice_line_validation_status" */
  update_invoice_line_validation_status_many:
    | (invoice_line_validation_status_mutation_response | null)[]
    | null;
  /** update data of the table: "invoice_validation_status" */
  update_invoice_validation_status: invoice_validation_status_mutation_response | null;
  /** update single row of the table: "invoice_validation_status" */
  update_invoice_validation_status_by_pk: invoice_validation_status | null;
  /** update multiples rows of table: "invoice_validation_status" */
  update_invoice_validation_status_many:
    | (invoice_validation_status_mutation_response | null)[]
    | null;
  /** update data of the table: "scheme_rule_type" */
  update_scheme_rule_type: scheme_rule_type_mutation_response | null;
  /** update single row of the table: "scheme_rule_type" */
  update_scheme_rule_type_by_pk: scheme_rule_type | null;
  /** update multiples rows of table: "scheme_rule_type" */
  update_scheme_rule_type_many:
    | (scheme_rule_type_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_customer" */
  update_turnover_customer: turnover_customer_mutation_response | null;
  /** update single row of the table: "turnover_customer" */
  update_turnover_customer_by_pk: turnover_customer | null;
  /** update multiples rows of table: "turnover_customer" */
  update_turnover_customer_many:
    | (turnover_customer_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status: turnover_invoice_line_validation_status_mutation_response | null;
  /** update single row of the table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status_by_pk: turnover_invoice_line_validation_status | null;
  /** update multiples rows of table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status_many:
    | (turnover_invoice_line_validation_status_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status: turnover_invoice_validation_status_mutation_response | null;
  /** update single row of the table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status_by_pk: turnover_invoice_validation_status | null;
  /** update multiples rows of table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status_many:
    | (turnover_invoice_validation_status_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_scheme" */
  update_turnover_scheme: turnover_scheme_mutation_response | null;
  /** update data of the table: "turnover_scheme_actions" */
  update_turnover_scheme_actions: turnover_scheme_actions_mutation_response | null;
  /** update single row of the table: "turnover_scheme_actions" */
  update_turnover_scheme_actions_by_pk: turnover_scheme_actions | null;
  /** update multiples rows of table: "turnover_scheme_actions" */
  update_turnover_scheme_actions_many:
    | (turnover_scheme_actions_mutation_response | null)[]
    | null;
  /** update single row of the table: "turnover_scheme" */
  update_turnover_scheme_by_pk: turnover_scheme | null;
  /** update multiples rows of table: "turnover_scheme" */
  update_turnover_scheme_many:
    | (turnover_scheme_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs: turnover_scheme_slabs_mutation_response | null;
  /** update single row of the table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs_by_pk: turnover_scheme_slabs | null;
  /** update multiples rows of table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs_many:
    | (turnover_scheme_slabs_mutation_response | null)[]
    | null;
  /** update data of the table: "turnover_scheme_type" */
  update_turnover_scheme_type: turnover_scheme_type_mutation_response | null;
  /** update single row of the table: "turnover_scheme_type" */
  update_turnover_scheme_type_by_pk: turnover_scheme_type | null;
  /** update multiples rows of table: "turnover_scheme_type" */
  update_turnover_scheme_type_many:
    | (turnover_scheme_type_mutation_response | null)[]
    | null;
  /** update data of the table: "turnoverinvoice" */
  update_turnoverinvoice: turnoverinvoice_mutation_response | null;
  /** update single row of the table: "turnoverinvoice" */
  update_turnoverinvoice_by_pk: turnoverinvoice | null;
  /** update data of the table: "turnoverinvoice_details" */
  update_turnoverinvoice_details: turnoverinvoice_details_mutation_response | null;
  /** update single row of the table: "turnoverinvoice_details" */
  update_turnoverinvoice_details_by_pk: turnoverinvoice_details | null;
  /** update multiples rows of table: "turnoverinvoice_details" */
  update_turnoverinvoice_details_many:
    | (turnoverinvoice_details_mutation_response | null)[]
    | null;
  /** update data of the table: "turnoverinvoice_history" */
  update_turnoverinvoice_history: turnoverinvoice_history_mutation_response | null;
  /** update single row of the table: "turnoverinvoice_history" */
  update_turnoverinvoice_history_by_pk: turnoverinvoice_history | null;
  /** update multiples rows of table: "turnoverinvoice_history" */
  update_turnoverinvoice_history_many:
    | (turnoverinvoice_history_mutation_response | null)[]
    | null;
  /** update data of the table: "turnoverinvoice_line" */
  update_turnoverinvoice_line: turnoverinvoice_line_mutation_response | null;
  /** update single row of the table: "turnoverinvoice_line" */
  update_turnoverinvoice_line_by_pk: turnoverinvoice_line | null;
  /** update multiples rows of table: "turnoverinvoice_line" */
  update_turnoverinvoice_line_many:
    | (turnoverinvoice_line_mutation_response | null)[]
    | null;
  /** update multiples rows of table: "turnoverinvoice" */
  update_turnoverinvoice_many:
    | (turnoverinvoice_mutation_response | null)[]
    | null;
  /** update data of the table: "turnoverline_history" */
  update_turnoverline_history: turnoverline_history_mutation_response | null;
  /** update single row of the table: "turnoverline_history" */
  update_turnoverline_history_by_pk: turnoverline_history | null;
  /** update multiples rows of table: "turnoverline_history" */
  update_turnoverline_history_many:
    | (turnoverline_history_mutation_response | null)[]
    | null;
  __typename: 'mutation_root';
}

/** column ordering options */
export type order_by =
  | 'asc'
  | 'asc_nulls_first'
  | 'asc_nulls_last'
  | 'desc'
  | 'desc_nulls_first'
  | 'desc_nulls_last';

export interface query_root {
  /** fetch data from the table: "customer_scheme_contribution" */
  customer_scheme_contribution: customer_scheme_contribution[];
  /** fetch aggregated fields from the table: "customer_scheme_contribution" */
  customer_scheme_contribution_aggregate: customer_scheme_contribution_aggregate;
  /** fetch data from the table: "customer_scheme_contribution" using primary key columns */
  customer_scheme_contribution_by_pk: customer_scheme_contribution | null;
  /** An array relationship */
  invoice_line_validation_status: invoice_line_validation_status[];
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate: invoice_line_validation_status_aggregate;
  /** fetch data from the table: "invoice_line_validation_status" using primary key columns */
  invoice_line_validation_status_by_pk: invoice_line_validation_status | null;
  /** An array relationship */
  invoice_validation_status: invoice_validation_status[];
  /** An aggregate relationship */
  invoice_validation_status_aggregate: invoice_validation_status_aggregate;
  /** fetch data from the table: "invoice_validation_status" using primary key columns */
  invoice_validation_status_by_pk: invoice_validation_status | null;
  /** fetch data from the table: "scheme_rule_type" */
  scheme_rule_type: scheme_rule_type[];
  /** fetch aggregated fields from the table: "scheme_rule_type" */
  scheme_rule_type_aggregate: scheme_rule_type_aggregate;
  /** fetch data from the table: "scheme_rule_type" using primary key columns */
  scheme_rule_type_by_pk: scheme_rule_type | null;
  /** fetch data from the table: "turnover_customer" */
  turnover_customer: turnover_customer[];
  /** fetch aggregated fields from the table: "turnover_customer" */
  turnover_customer_aggregate: turnover_customer_aggregate;
  /** fetch data from the table: "turnover_customer" using primary key columns */
  turnover_customer_by_pk: turnover_customer | null;
  /** fetch data from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status: turnover_invoice_line_validation_status[];
  /** fetch aggregated fields from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_aggregate: turnover_invoice_line_validation_status_aggregate;
  /** fetch data from the table: "turnover_invoice_line_validation_status" using primary key columns */
  turnover_invoice_line_validation_status_by_pk: turnover_invoice_line_validation_status | null;
  /** fetch data from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status: turnover_invoice_validation_status[];
  /** fetch aggregated fields from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_aggregate: turnover_invoice_validation_status_aggregate;
  /** fetch data from the table: "turnover_invoice_validation_status" using primary key columns */
  turnover_invoice_validation_status_by_pk: turnover_invoice_validation_status | null;
  /** fetch data from the table: "turnover_scheme" */
  turnover_scheme: turnover_scheme[];
  /** An array relationship */
  turnover_scheme_actions: turnover_scheme_actions[];
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate: turnover_scheme_actions_aggregate;
  /** fetch data from the table: "turnover_scheme_actions" using primary key columns */
  turnover_scheme_actions_by_pk: turnover_scheme_actions | null;
  /** fetch aggregated fields from the table: "turnover_scheme" */
  turnover_scheme_aggregate: turnover_scheme_aggregate;
  /** fetch data from the table: "turnover_scheme" using primary key columns */
  turnover_scheme_by_pk: turnover_scheme | null;
  /** fetch data from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs: turnover_scheme_slabs[];
  /** fetch aggregated fields from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs_aggregate: turnover_scheme_slabs_aggregate;
  /** fetch data from the table: "turnover_scheme_slabs" using primary key columns */
  turnover_scheme_slabs_by_pk: turnover_scheme_slabs | null;
  /** fetch data from the table: "turnover_scheme_type" */
  turnover_scheme_type: turnover_scheme_type[];
  /** fetch aggregated fields from the table: "turnover_scheme_type" */
  turnover_scheme_type_aggregate: turnover_scheme_type_aggregate;
  /** fetch data from the table: "turnover_scheme_type" using primary key columns */
  turnover_scheme_type_by_pk: turnover_scheme_type | null;
  /** fetch data from the table: "turnoverinvoice" */
  turnoverinvoice: turnoverinvoice[];
  /** fetch aggregated fields from the table: "turnoverinvoice" */
  turnoverinvoice_aggregate: turnoverinvoice_aggregate;
  /** fetch data from the table: "turnoverinvoice" using primary key columns */
  turnoverinvoice_by_pk: turnoverinvoice | null;
  /** fetch data from the table: "turnoverinvoice_details" */
  turnoverinvoice_details: turnoverinvoice_details[];
  /** fetch aggregated fields from the table: "turnoverinvoice_details" */
  turnoverinvoice_details_aggregate: turnoverinvoice_details_aggregate;
  /** fetch data from the table: "turnoverinvoice_details" using primary key columns */
  turnoverinvoice_details_by_pk: turnoverinvoice_details | null;
  /** fetch data from the table: "turnoverinvoice_history" */
  turnoverinvoice_history: turnoverinvoice_history[];
  /** fetch aggregated fields from the table: "turnoverinvoice_history" */
  turnoverinvoice_history_aggregate: turnoverinvoice_history_aggregate;
  /** fetch data from the table: "turnoverinvoice_history" using primary key columns */
  turnoverinvoice_history_by_pk: turnoverinvoice_history | null;
  /** fetch data from the table: "turnoverinvoice_line" */
  turnoverinvoice_line: turnoverinvoice_line[];
  /** fetch aggregated fields from the table: "turnoverinvoice_line" */
  turnoverinvoice_line_aggregate: turnoverinvoice_line_aggregate;
  /** fetch data from the table: "turnoverinvoice_line" using primary key columns */
  turnoverinvoice_line_by_pk: turnoverinvoice_line | null;
  /** fetch data from the table: "turnoverline_history" */
  turnoverline_history: turnoverline_history[];
  /** fetch aggregated fields from the table: "turnoverline_history" */
  turnoverline_history_aggregate: turnoverline_history_aggregate;
  /** fetch data from the table: "turnoverline_history" using primary key columns */
  turnoverline_history_by_pk: turnoverline_history | null;
  __typename: 'query_root';
}

/** columns and relationships of "scheme_rule_type" */
export interface scheme_rule_type {
  comment: Scalars['String'] | null;
  value: Scalars['String'];
  __typename: 'scheme_rule_type';
}

/** aggregated selection of "scheme_rule_type" */
export interface scheme_rule_type_aggregate {
  aggregate: scheme_rule_type_aggregate_fields | null;
  nodes: scheme_rule_type[];
  __typename: 'scheme_rule_type_aggregate';
}

/** aggregate fields of "scheme_rule_type" */
export interface scheme_rule_type_aggregate_fields {
  count: Scalars['Int'];
  max: scheme_rule_type_max_fields | null;
  min: scheme_rule_type_min_fields | null;
  __typename: 'scheme_rule_type_aggregate_fields';
}

/** unique or primary key constraints on table "scheme_rule_type" */
export type scheme_rule_type_constraint =
  | 'scheme_rule_type_pkey'
  | 'scheme_rule_value_key';

export type scheme_rule_type_enum = 'CUSTOM' | 'INVOICE';

/** aggregate max on columns */
export interface scheme_rule_type_max_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'scheme_rule_type_max_fields';
}

/** aggregate min on columns */
export interface scheme_rule_type_min_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'scheme_rule_type_min_fields';
}

/** response of any mutation on the table "scheme_rule_type" */
export interface scheme_rule_type_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: scheme_rule_type[];
  __typename: 'scheme_rule_type_mutation_response';
}

/** select columns of table "scheme_rule_type" */
export type scheme_rule_type_select_column = 'comment' | 'value';

/** update columns of table "scheme_rule_type" */
export type scheme_rule_type_update_column = 'comment' | 'value';

export interface subscription_root {
  /** fetch data from the table: "customer_scheme_contribution" */
  customer_scheme_contribution: customer_scheme_contribution[];
  /** fetch aggregated fields from the table: "customer_scheme_contribution" */
  customer_scheme_contribution_aggregate: customer_scheme_contribution_aggregate;
  /** fetch data from the table: "customer_scheme_contribution" using primary key columns */
  customer_scheme_contribution_by_pk: customer_scheme_contribution | null;
  /** fetch data from the table in a streaming manner: "customer_scheme_contribution" */
  customer_scheme_contribution_stream: customer_scheme_contribution[];
  /** An array relationship */
  invoice_line_validation_status: invoice_line_validation_status[];
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate: invoice_line_validation_status_aggregate;
  /** fetch data from the table: "invoice_line_validation_status" using primary key columns */
  invoice_line_validation_status_by_pk: invoice_line_validation_status | null;
  /** fetch data from the table in a streaming manner: "invoice_line_validation_status" */
  invoice_line_validation_status_stream: invoice_line_validation_status[];
  /** An array relationship */
  invoice_validation_status: invoice_validation_status[];
  /** An aggregate relationship */
  invoice_validation_status_aggregate: invoice_validation_status_aggregate;
  /** fetch data from the table: "invoice_validation_status" using primary key columns */
  invoice_validation_status_by_pk: invoice_validation_status | null;
  /** fetch data from the table in a streaming manner: "invoice_validation_status" */
  invoice_validation_status_stream: invoice_validation_status[];
  /** fetch data from the table: "scheme_rule_type" */
  scheme_rule_type: scheme_rule_type[];
  /** fetch aggregated fields from the table: "scheme_rule_type" */
  scheme_rule_type_aggregate: scheme_rule_type_aggregate;
  /** fetch data from the table: "scheme_rule_type" using primary key columns */
  scheme_rule_type_by_pk: scheme_rule_type | null;
  /** fetch data from the table in a streaming manner: "scheme_rule_type" */
  scheme_rule_type_stream: scheme_rule_type[];
  /** fetch data from the table: "turnover_customer" */
  turnover_customer: turnover_customer[];
  /** fetch aggregated fields from the table: "turnover_customer" */
  turnover_customer_aggregate: turnover_customer_aggregate;
  /** fetch data from the table: "turnover_customer" using primary key columns */
  turnover_customer_by_pk: turnover_customer | null;
  /** fetch data from the table in a streaming manner: "turnover_customer" */
  turnover_customer_stream: turnover_customer[];
  /** fetch data from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status: turnover_invoice_line_validation_status[];
  /** fetch aggregated fields from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_aggregate: turnover_invoice_line_validation_status_aggregate;
  /** fetch data from the table: "turnover_invoice_line_validation_status" using primary key columns */
  turnover_invoice_line_validation_status_by_pk: turnover_invoice_line_validation_status | null;
  /** fetch data from the table in a streaming manner: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_stream: turnover_invoice_line_validation_status[];
  /** fetch data from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status: turnover_invoice_validation_status[];
  /** fetch aggregated fields from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_aggregate: turnover_invoice_validation_status_aggregate;
  /** fetch data from the table: "turnover_invoice_validation_status" using primary key columns */
  turnover_invoice_validation_status_by_pk: turnover_invoice_validation_status | null;
  /** fetch data from the table in a streaming manner: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_stream: turnover_invoice_validation_status[];
  /** fetch data from the table: "turnover_scheme" */
  turnover_scheme: turnover_scheme[];
  /** An array relationship */
  turnover_scheme_actions: turnover_scheme_actions[];
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate: turnover_scheme_actions_aggregate;
  /** fetch data from the table: "turnover_scheme_actions" using primary key columns */
  turnover_scheme_actions_by_pk: turnover_scheme_actions | null;
  /** fetch data from the table in a streaming manner: "turnover_scheme_actions" */
  turnover_scheme_actions_stream: turnover_scheme_actions[];
  /** fetch aggregated fields from the table: "turnover_scheme" */
  turnover_scheme_aggregate: turnover_scheme_aggregate;
  /** fetch data from the table: "turnover_scheme" using primary key columns */
  turnover_scheme_by_pk: turnover_scheme | null;
  /** fetch data from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs: turnover_scheme_slabs[];
  /** fetch aggregated fields from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs_aggregate: turnover_scheme_slabs_aggregate;
  /** fetch data from the table: "turnover_scheme_slabs" using primary key columns */
  turnover_scheme_slabs_by_pk: turnover_scheme_slabs | null;
  /** fetch data from the table in a streaming manner: "turnover_scheme_slabs" */
  turnover_scheme_slabs_stream: turnover_scheme_slabs[];
  /** fetch data from the table in a streaming manner: "turnover_scheme" */
  turnover_scheme_stream: turnover_scheme[];
  /** fetch data from the table: "turnover_scheme_type" */
  turnover_scheme_type: turnover_scheme_type[];
  /** fetch aggregated fields from the table: "turnover_scheme_type" */
  turnover_scheme_type_aggregate: turnover_scheme_type_aggregate;
  /** fetch data from the table: "turnover_scheme_type" using primary key columns */
  turnover_scheme_type_by_pk: turnover_scheme_type | null;
  /** fetch data from the table in a streaming manner: "turnover_scheme_type" */
  turnover_scheme_type_stream: turnover_scheme_type[];
  /** fetch data from the table: "turnoverinvoice" */
  turnoverinvoice: turnoverinvoice[];
  /** fetch aggregated fields from the table: "turnoverinvoice" */
  turnoverinvoice_aggregate: turnoverinvoice_aggregate;
  /** fetch data from the table: "turnoverinvoice" using primary key columns */
  turnoverinvoice_by_pk: turnoverinvoice | null;
  /** fetch data from the table: "turnoverinvoice_details" */
  turnoverinvoice_details: turnoverinvoice_details[];
  /** fetch aggregated fields from the table: "turnoverinvoice_details" */
  turnoverinvoice_details_aggregate: turnoverinvoice_details_aggregate;
  /** fetch data from the table: "turnoverinvoice_details" using primary key columns */
  turnoverinvoice_details_by_pk: turnoverinvoice_details | null;
  /** fetch data from the table in a streaming manner: "turnoverinvoice_details" */
  turnoverinvoice_details_stream: turnoverinvoice_details[];
  /** fetch data from the table: "turnoverinvoice_history" */
  turnoverinvoice_history: turnoverinvoice_history[];
  /** fetch aggregated fields from the table: "turnoverinvoice_history" */
  turnoverinvoice_history_aggregate: turnoverinvoice_history_aggregate;
  /** fetch data from the table: "turnoverinvoice_history" using primary key columns */
  turnoverinvoice_history_by_pk: turnoverinvoice_history | null;
  /** fetch data from the table in a streaming manner: "turnoverinvoice_history" */
  turnoverinvoice_history_stream: turnoverinvoice_history[];
  /** fetch data from the table: "turnoverinvoice_line" */
  turnoverinvoice_line: turnoverinvoice_line[];
  /** fetch aggregated fields from the table: "turnoverinvoice_line" */
  turnoverinvoice_line_aggregate: turnoverinvoice_line_aggregate;
  /** fetch data from the table: "turnoverinvoice_line" using primary key columns */
  turnoverinvoice_line_by_pk: turnoverinvoice_line | null;
  /** fetch data from the table in a streaming manner: "turnoverinvoice_line" */
  turnoverinvoice_line_stream: turnoverinvoice_line[];
  /** fetch data from the table in a streaming manner: "turnoverinvoice" */
  turnoverinvoice_stream: turnoverinvoice[];
  /** fetch data from the table: "turnoverline_history" */
  turnoverline_history: turnoverline_history[];
  /** fetch aggregated fields from the table: "turnoverline_history" */
  turnoverline_history_aggregate: turnoverline_history_aggregate;
  /** fetch data from the table: "turnoverline_history" using primary key columns */
  turnoverline_history_by_pk: turnoverline_history | null;
  /** fetch data from the table in a streaming manner: "turnoverline_history" */
  turnoverline_history_stream: turnoverline_history[];
  __typename: 'subscription_root';
}

/** columns and relationships of "turnover_customer" */
export interface turnover_customer {
  company_name: Scalars['String'] | null;
  contribution_amount: Scalars['numeric'] | null;
  customer_id: Scalars['String'] | null;
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'];
  mapped_amount: Scalars['Int'];
  scheme_count: Scalars['Int'] | null;
  scheme_sku_count: Scalars['Int'] | null;
  total_invoice: Scalars['Int'] | null;
  total_invoice_amount: Scalars['Int'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'turnover_customer';
}

/** aggregated selection of "turnover_customer" */
export interface turnover_customer_aggregate {
  aggregate: turnover_customer_aggregate_fields | null;
  nodes: turnover_customer[];
  __typename: 'turnover_customer_aggregate';
}

/** aggregate fields of "turnover_customer" */
export interface turnover_customer_aggregate_fields {
  avg: turnover_customer_avg_fields | null;
  count: Scalars['Int'];
  max: turnover_customer_max_fields | null;
  min: turnover_customer_min_fields | null;
  stddev: turnover_customer_stddev_fields | null;
  stddev_pop: turnover_customer_stddev_pop_fields | null;
  stddev_samp: turnover_customer_stddev_samp_fields | null;
  sum: turnover_customer_sum_fields | null;
  var_pop: turnover_customer_var_pop_fields | null;
  var_samp: turnover_customer_var_samp_fields | null;
  variance: turnover_customer_variance_fields | null;
  __typename: 'turnover_customer_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnover_customer_avg_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_avg_fields';
}

/** unique or primary key constraints on table "turnover_customer" */
export type turnover_customer_constraint = 'turnover_customer_pkey';

/** aggregate max on columns */
export interface turnover_customer_max_fields {
  company_name: Scalars['String'] | null;
  contribution_amount: Scalars['numeric'] | null;
  customer_id: Scalars['String'] | null;
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  mapped_amount: Scalars['Int'] | null;
  scheme_count: Scalars['Int'] | null;
  scheme_sku_count: Scalars['Int'] | null;
  total_invoice: Scalars['Int'] | null;
  total_invoice_amount: Scalars['Int'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'turnover_customer_max_fields';
}

/** aggregate min on columns */
export interface turnover_customer_min_fields {
  company_name: Scalars['String'] | null;
  contribution_amount: Scalars['numeric'] | null;
  customer_id: Scalars['String'] | null;
  customer_name: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  mapped_amount: Scalars['Int'] | null;
  scheme_count: Scalars['Int'] | null;
  scheme_sku_count: Scalars['Int'] | null;
  total_invoice: Scalars['Int'] | null;
  total_invoice_amount: Scalars['Int'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'turnover_customer_min_fields';
}

/** response of any mutation on the table "turnover_customer" */
export interface turnover_customer_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_customer[];
  __typename: 'turnover_customer_mutation_response';
}

/** select columns of table "turnover_customer" */
export type turnover_customer_select_column =
  | 'company_name'
  | 'contribution_amount'
  | 'customer_id'
  | 'customer_name'
  | 'id'
  | 'mapped_amount'
  | 'scheme_count'
  | 'scheme_sku_count'
  | 'total_invoice'
  | 'total_invoice_amount'
  | 'workspaceId';

/** aggregate stddev on columns */
export interface turnover_customer_stddev_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnover_customer_stddev_pop_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnover_customer_stddev_samp_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnover_customer_sum_fields {
  contribution_amount: Scalars['numeric'] | null;
  mapped_amount: Scalars['Int'] | null;
  scheme_count: Scalars['Int'] | null;
  scheme_sku_count: Scalars['Int'] | null;
  total_invoice: Scalars['Int'] | null;
  total_invoice_amount: Scalars['Int'] | null;
  __typename: 'turnover_customer_sum_fields';
}

/** update columns of table "turnover_customer" */
export type turnover_customer_update_column =
  | 'company_name'
  | 'contribution_amount'
  | 'customer_id'
  | 'customer_name'
  | 'id'
  | 'mapped_amount'
  | 'scheme_count'
  | 'scheme_sku_count'
  | 'total_invoice'
  | 'total_invoice_amount'
  | 'workspaceId';

/** aggregate var_pop on columns */
export interface turnover_customer_var_pop_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnover_customer_var_samp_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnover_customer_variance_fields {
  contribution_amount: Scalars['Float'] | null;
  mapped_amount: Scalars['Float'] | null;
  scheme_count: Scalars['Float'] | null;
  scheme_sku_count: Scalars['Float'] | null;
  total_invoice: Scalars['Float'] | null;
  total_invoice_amount: Scalars['Float'] | null;
  __typename: 'turnover_customer_variance_fields';
}

/** columns and relationships of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status {
  comment: Scalars['String'] | null;
  value: Scalars['String'];
  __typename: 'turnover_invoice_line_validation_status';
}

/** aggregated selection of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_aggregate {
  aggregate: turnover_invoice_line_validation_status_aggregate_fields | null;
  nodes: turnover_invoice_line_validation_status[];
  __typename: 'turnover_invoice_line_validation_status_aggregate';
}

/** aggregate fields of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_aggregate_fields {
  count: Scalars['Int'];
  max: turnover_invoice_line_validation_status_max_fields | null;
  min: turnover_invoice_line_validation_status_min_fields | null;
  __typename: 'turnover_invoice_line_validation_status_aggregate_fields';
}

/** unique or primary key constraints on table "turnover_invoice_line_validation_status" */
export type turnover_invoice_line_validation_status_constraint =
  'turnover_invoice_line_validation_status_pkey';

export type turnover_invoice_line_validation_status_enum =
  | 'HSN_NOT_FOUND'
  | 'LINE_TOTAL_NOT_FOUND'
  | 'QUANTITY_NOT_FOUND'
  | 'UNIT_NOT_FOUND'
  | 'UNIT_PRICE_NOT_FOUND';

/** aggregate max on columns */
export interface turnover_invoice_line_validation_status_max_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_invoice_line_validation_status_max_fields';
}

/** aggregate min on columns */
export interface turnover_invoice_line_validation_status_min_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_invoice_line_validation_status_min_fields';
}

/** response of any mutation on the table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_invoice_line_validation_status[];
  __typename: 'turnover_invoice_line_validation_status_mutation_response';
}

/** select columns of table "turnover_invoice_line_validation_status" */
export type turnover_invoice_line_validation_status_select_column =
  | 'comment'
  | 'value';

/** update columns of table "turnover_invoice_line_validation_status" */
export type turnover_invoice_line_validation_status_update_column =
  | 'comment'
  | 'value';

/** columns and relationships of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status {
  comment: Scalars['String'] | null;
  value: Scalars['String'];
  __typename: 'turnover_invoice_validation_status';
}

/** aggregated selection of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_aggregate {
  aggregate: turnover_invoice_validation_status_aggregate_fields | null;
  nodes: turnover_invoice_validation_status[];
  __typename: 'turnover_invoice_validation_status_aggregate';
}

/** aggregate fields of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_aggregate_fields {
  count: Scalars['Int'];
  max: turnover_invoice_validation_status_max_fields | null;
  min: turnover_invoice_validation_status_min_fields | null;
  __typename: 'turnover_invoice_validation_status_aggregate_fields';
}

/** unique or primary key constraints on table "turnover_invoice_validation_status" */
export type turnover_invoice_validation_status_constraint =
  'validation_status_pkey';

export type turnover_invoice_validation_status_enum =
  | 'BUYER_NOT_FOUND'
  | 'DISTRIBUTOR_NOT_FOUND'
  | 'DUPLICATE_INVOICE'
  | 'INCOMPLETE_DATA'
  | 'PARSING_FAILED'
  | 'PARTIALLY_MAPPED'
  | 'PARTIALLY_UPLOADED'
  | 'SUCCESSFUL'
  | 'UNMAPPED_PRODUCT';

/** aggregate max on columns */
export interface turnover_invoice_validation_status_max_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_invoice_validation_status_max_fields';
}

/** aggregate min on columns */
export interface turnover_invoice_validation_status_min_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_invoice_validation_status_min_fields';
}

/** response of any mutation on the table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_invoice_validation_status[];
  __typename: 'turnover_invoice_validation_status_mutation_response';
}

/** select columns of table "turnover_invoice_validation_status" */
export type turnover_invoice_validation_status_select_column =
  | 'comment'
  | 'value';

/** update columns of table "turnover_invoice_validation_status" */
export type turnover_invoice_validation_status_update_column =
  | 'comment'
  | 'value';

/** columns and relationships of "turnover_scheme" */
export interface turnover_scheme {
  code: Scalars['String'];
  created_at: Scalars['timestamp'] | null;
  /** An array relationship */
  customer_scheme_contributions: customer_scheme_contribution[];
  /** An aggregate relationship */
  customer_scheme_contributions_aggregate: customer_scheme_contribution_aggregate;
  description: Scalars['String'] | null;
  end_date: Scalars['date'] | null;
  fileName: Scalars['String'] | null;
  id: Scalars['uuid'];
  is_disabled: Scalars['Boolean'];
  name: Scalars['String'];
  scheme_rule: Scalars['jsonb'] | null;
  sort_order: Scalars['Int'] | null;
  start_date: Scalars['date'];
  /** An array relationship */
  turnover_scheme_actions: turnover_scheme_actions[];
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate: turnover_scheme_actions_aggregate;
  /** An array relationship */
  turnoverinvoice_lines: turnoverinvoice_line[];
  /** An aggregate relationship */
  turnoverinvoice_lines_aggregate: turnoverinvoice_line_aggregate;
  type: turnover_scheme_type_enum | null;
  updated_at: Scalars['timestamp'] | null;
  workspace_id: Scalars['uuid'];
  __typename: 'turnover_scheme';
}

/** columns and relationships of "turnover_scheme_actions" */
export interface turnover_scheme_actions {
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  points: Scalars['Int'] | null;
  quantity: Scalars['Int'] | null;
  quantity_multiplier: Scalars['numeric'] | null;
  rule: scheme_rule_type_enum | null;
  scheme_id: Scalars['uuid'];
  type: Scalars['String'];
  updated_at: Scalars['timestamptz'];
  workspace_id: Scalars['uuid'];
  __typename: 'turnover_scheme_actions';
}

/** aggregated selection of "turnover_scheme_actions" */
export interface turnover_scheme_actions_aggregate {
  aggregate: turnover_scheme_actions_aggregate_fields | null;
  nodes: turnover_scheme_actions[];
  __typename: 'turnover_scheme_actions_aggregate';
}

/** aggregate fields of "turnover_scheme_actions" */
export interface turnover_scheme_actions_aggregate_fields {
  avg: turnover_scheme_actions_avg_fields | null;
  count: Scalars['Int'];
  max: turnover_scheme_actions_max_fields | null;
  min: turnover_scheme_actions_min_fields | null;
  stddev: turnover_scheme_actions_stddev_fields | null;
  stddev_pop: turnover_scheme_actions_stddev_pop_fields | null;
  stddev_samp: turnover_scheme_actions_stddev_samp_fields | null;
  sum: turnover_scheme_actions_sum_fields | null;
  var_pop: turnover_scheme_actions_var_pop_fields | null;
  var_samp: turnover_scheme_actions_var_samp_fields | null;
  variance: turnover_scheme_actions_variance_fields | null;
  __typename: 'turnover_scheme_actions_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnover_scheme_actions_avg_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_avg_fields';
}

/** unique or primary key constraints on table "turnover_scheme_actions" */
export type turnover_scheme_actions_constraint = 'turnover_scheme_actions_pkey';

/** aggregate max on columns */
export interface turnover_scheme_actions_max_fields {
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  points: Scalars['Int'] | null;
  quantity: Scalars['Int'] | null;
  quantity_multiplier: Scalars['numeric'] | null;
  scheme_id: Scalars['uuid'] | null;
  type: Scalars['String'] | null;
  updated_at: Scalars['timestamptz'] | null;
  workspace_id: Scalars['uuid'] | null;
  __typename: 'turnover_scheme_actions_max_fields';
}

/** aggregate min on columns */
export interface turnover_scheme_actions_min_fields {
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  points: Scalars['Int'] | null;
  quantity: Scalars['Int'] | null;
  quantity_multiplier: Scalars['numeric'] | null;
  scheme_id: Scalars['uuid'] | null;
  type: Scalars['String'] | null;
  updated_at: Scalars['timestamptz'] | null;
  workspace_id: Scalars['uuid'] | null;
  __typename: 'turnover_scheme_actions_min_fields';
}

/** response of any mutation on the table "turnover_scheme_actions" */
export interface turnover_scheme_actions_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_scheme_actions[];
  __typename: 'turnover_scheme_actions_mutation_response';
}

/** select columns of table "turnover_scheme_actions" */
export type turnover_scheme_actions_select_column =
  | 'contribution'
  | 'created_at'
  | 'id'
  | 'points'
  | 'quantity'
  | 'quantity_multiplier'
  | 'rule'
  | 'scheme_id'
  | 'type'
  | 'updated_at'
  | 'workspace_id';

/** aggregate stddev on columns */
export interface turnover_scheme_actions_stddev_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_actions_stddev_pop_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_actions_stddev_samp_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnover_scheme_actions_sum_fields {
  contribution: Scalars['numeric'] | null;
  points: Scalars['Int'] | null;
  quantity: Scalars['Int'] | null;
  quantity_multiplier: Scalars['numeric'] | null;
  __typename: 'turnover_scheme_actions_sum_fields';
}

/** update columns of table "turnover_scheme_actions" */
export type turnover_scheme_actions_update_column =
  | 'contribution'
  | 'created_at'
  | 'id'
  | 'points'
  | 'quantity'
  | 'quantity_multiplier'
  | 'rule'
  | 'scheme_id'
  | 'type'
  | 'updated_at'
  | 'workspace_id';

/** aggregate var_pop on columns */
export interface turnover_scheme_actions_var_pop_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnover_scheme_actions_var_samp_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnover_scheme_actions_variance_fields {
  contribution: Scalars['Float'] | null;
  points: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  quantity_multiplier: Scalars['Float'] | null;
  __typename: 'turnover_scheme_actions_variance_fields';
}

/** aggregated selection of "turnover_scheme" */
export interface turnover_scheme_aggregate {
  aggregate: turnover_scheme_aggregate_fields | null;
  nodes: turnover_scheme[];
  __typename: 'turnover_scheme_aggregate';
}

/** aggregate fields of "turnover_scheme" */
export interface turnover_scheme_aggregate_fields {
  avg: turnover_scheme_avg_fields | null;
  count: Scalars['Int'];
  max: turnover_scheme_max_fields | null;
  min: turnover_scheme_min_fields | null;
  stddev: turnover_scheme_stddev_fields | null;
  stddev_pop: turnover_scheme_stddev_pop_fields | null;
  stddev_samp: turnover_scheme_stddev_samp_fields | null;
  sum: turnover_scheme_sum_fields | null;
  var_pop: turnover_scheme_var_pop_fields | null;
  var_samp: turnover_scheme_var_samp_fields | null;
  variance: turnover_scheme_variance_fields | null;
  __typename: 'turnover_scheme_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnover_scheme_avg_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_avg_fields';
}

/** unique or primary key constraints on table "turnover_scheme" */
export type turnover_scheme_constraint =
  | 'turnover_scheme_pkey'
  | 'turnover_scheme_workspace_code_key';

/** aggregate max on columns */
export interface turnover_scheme_max_fields {
  code: Scalars['String'] | null;
  created_at: Scalars['timestamp'] | null;
  description: Scalars['String'] | null;
  end_date: Scalars['date'] | null;
  fileName: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  name: Scalars['String'] | null;
  sort_order: Scalars['Int'] | null;
  start_date: Scalars['date'] | null;
  updated_at: Scalars['timestamp'] | null;
  workspace_id: Scalars['uuid'] | null;
  __typename: 'turnover_scheme_max_fields';
}

/** aggregate min on columns */
export interface turnover_scheme_min_fields {
  code: Scalars['String'] | null;
  created_at: Scalars['timestamp'] | null;
  description: Scalars['String'] | null;
  end_date: Scalars['date'] | null;
  fileName: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  name: Scalars['String'] | null;
  sort_order: Scalars['Int'] | null;
  start_date: Scalars['date'] | null;
  updated_at: Scalars['timestamp'] | null;
  workspace_id: Scalars['uuid'] | null;
  __typename: 'turnover_scheme_min_fields';
}

/** response of any mutation on the table "turnover_scheme" */
export interface turnover_scheme_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_scheme[];
  __typename: 'turnover_scheme_mutation_response';
}

/** select columns of table "turnover_scheme" */
export type turnover_scheme_select_column =
  | 'code'
  | 'created_at'
  | 'description'
  | 'end_date'
  | 'fileName'
  | 'id'
  | 'is_disabled'
  | 'name'
  | 'scheme_rule'
  | 'sort_order'
  | 'start_date'
  | 'type'
  | 'updated_at'
  | 'workspace_id';

/** columns and relationships of "turnover_scheme_slabs" */
export interface turnover_scheme_slabs {
  contribution: Scalars['numeric'];
  emoji: Scalars['String'] | null;
  id: Scalars['uuid'];
  rewards: Scalars['String'] | null;
  workspace_id: Scalars['String'] | null;
  __typename: 'turnover_scheme_slabs';
}

/** aggregated selection of "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_aggregate {
  aggregate: turnover_scheme_slabs_aggregate_fields | null;
  nodes: turnover_scheme_slabs[];
  __typename: 'turnover_scheme_slabs_aggregate';
}

/** aggregate fields of "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_aggregate_fields {
  avg: turnover_scheme_slabs_avg_fields | null;
  count: Scalars['Int'];
  max: turnover_scheme_slabs_max_fields | null;
  min: turnover_scheme_slabs_min_fields | null;
  stddev: turnover_scheme_slabs_stddev_fields | null;
  stddev_pop: turnover_scheme_slabs_stddev_pop_fields | null;
  stddev_samp: turnover_scheme_slabs_stddev_samp_fields | null;
  sum: turnover_scheme_slabs_sum_fields | null;
  var_pop: turnover_scheme_slabs_var_pop_fields | null;
  var_samp: turnover_scheme_slabs_var_samp_fields | null;
  variance: turnover_scheme_slabs_variance_fields | null;
  __typename: 'turnover_scheme_slabs_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnover_scheme_slabs_avg_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_avg_fields';
}

/** unique or primary key constraints on table "turnover_scheme_slabs" */
export type turnover_scheme_slabs_constraint = 'turnover_scheme_slabs_pkey';

/** aggregate max on columns */
export interface turnover_scheme_slabs_max_fields {
  contribution: Scalars['numeric'] | null;
  emoji: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  rewards: Scalars['String'] | null;
  workspace_id: Scalars['String'] | null;
  __typename: 'turnover_scheme_slabs_max_fields';
}

/** aggregate min on columns */
export interface turnover_scheme_slabs_min_fields {
  contribution: Scalars['numeric'] | null;
  emoji: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  rewards: Scalars['String'] | null;
  workspace_id: Scalars['String'] | null;
  __typename: 'turnover_scheme_slabs_min_fields';
}

/** response of any mutation on the table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_scheme_slabs[];
  __typename: 'turnover_scheme_slabs_mutation_response';
}

/** select columns of table "turnover_scheme_slabs" */
export type turnover_scheme_slabs_select_column =
  | 'contribution'
  | 'emoji'
  | 'id'
  | 'rewards'
  | 'workspace_id';

/** aggregate stddev on columns */
export interface turnover_scheme_slabs_stddev_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_slabs_stddev_pop_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_slabs_stddev_samp_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnover_scheme_slabs_sum_fields {
  contribution: Scalars['numeric'] | null;
  __typename: 'turnover_scheme_slabs_sum_fields';
}

/** update columns of table "turnover_scheme_slabs" */
export type turnover_scheme_slabs_update_column =
  | 'contribution'
  | 'emoji'
  | 'id'
  | 'rewards'
  | 'workspace_id';

/** aggregate var_pop on columns */
export interface turnover_scheme_slabs_var_pop_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnover_scheme_slabs_var_samp_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnover_scheme_slabs_variance_fields {
  contribution: Scalars['Float'] | null;
  __typename: 'turnover_scheme_slabs_variance_fields';
}

/** aggregate stddev on columns */
export interface turnover_scheme_stddev_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_stddev_pop_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_stddev_samp_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnover_scheme_sum_fields {
  sort_order: Scalars['Int'] | null;
  __typename: 'turnover_scheme_sum_fields';
}

/** columns and relationships of "turnover_scheme_type" */
export interface turnover_scheme_type {
  comment: Scalars['String'] | null;
  value: Scalars['String'];
  __typename: 'turnover_scheme_type';
}

/** aggregated selection of "turnover_scheme_type" */
export interface turnover_scheme_type_aggregate {
  aggregate: turnover_scheme_type_aggregate_fields | null;
  nodes: turnover_scheme_type[];
  __typename: 'turnover_scheme_type_aggregate';
}

/** aggregate fields of "turnover_scheme_type" */
export interface turnover_scheme_type_aggregate_fields {
  count: Scalars['Int'];
  max: turnover_scheme_type_max_fields | null;
  min: turnover_scheme_type_min_fields | null;
  __typename: 'turnover_scheme_type_aggregate_fields';
}

/** unique or primary key constraints on table "turnover_scheme_type" */
export type turnover_scheme_type_constraint = 'turnover_scheme_type_pkey';

export type turnover_scheme_type_enum = 'POINTS' | 'VALUE';

/** aggregate max on columns */
export interface turnover_scheme_type_max_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_scheme_type_max_fields';
}

/** aggregate min on columns */
export interface turnover_scheme_type_min_fields {
  comment: Scalars['String'] | null;
  value: Scalars['String'] | null;
  __typename: 'turnover_scheme_type_min_fields';
}

/** response of any mutation on the table "turnover_scheme_type" */
export interface turnover_scheme_type_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnover_scheme_type[];
  __typename: 'turnover_scheme_type_mutation_response';
}

/** select columns of table "turnover_scheme_type" */
export type turnover_scheme_type_select_column = 'comment' | 'value';

/** update columns of table "turnover_scheme_type" */
export type turnover_scheme_type_update_column = 'comment' | 'value';

/** update columns of table "turnover_scheme" */
export type turnover_scheme_update_column =
  | 'code'
  | 'created_at'
  | 'description'
  | 'end_date'
  | 'fileName'
  | 'id'
  | 'is_disabled'
  | 'name'
  | 'scheme_rule'
  | 'sort_order'
  | 'start_date'
  | 'type'
  | 'updated_at'
  | 'workspace_id';

/** aggregate var_pop on columns */
export interface turnover_scheme_var_pop_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnover_scheme_var_samp_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnover_scheme_variance_fields {
  sort_order: Scalars['Float'] | null;
  __typename: 'turnover_scheme_variance_fields';
}

/** columns and relationships of "turnoverinvoice" */
export interface turnoverinvoice {
  approved_rejected_by: Scalars['String'] | null;
  approved_rejected_by_name: Scalars['String'] | null;
  approved_rejected_date: Scalars['date'] | null;
  buyername: Scalars['String'] | null;
  cess: Scalars['Int'] | null;
  cfa_id: Scalars['String'] | null;
  cgst: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  customerId: Scalars['String'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  evaluate_status: Scalars['Boolean'];
  freight_charges: Scalars['Int'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  id: Scalars['uuid'];
  igst: Scalars['numeric'] | null;
  invoice_amount: Scalars['numeric'] | null;
  invoice_date: Scalars['date'] | null;
  invoice_file: Scalars['String'][] | null;
  invoice_number: Scalars['String'] | null;
  /** An array relationship */
  invoice_validation_status: invoice_validation_status[];
  /** An aggregate relationship */
  invoice_validation_status_aggregate: invoice_validation_status_aggregate;
  issues: Scalars['json'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  remark: Scalars['String'] | null;
  roundOff: Scalars['numeric'] | null;
  secondary_discount: Scalars['numeric'] | null;
  sellername: Scalars['String'] | null;
  sgst: Scalars['numeric'] | null;
  status: Scalars['String'];
  submittedby: Scalars['String'] | null;
  tax_amount_in_words: Scalars['String'] | null;
  taxableValue: Scalars['numeric'] | null;
  total_amount_in_words: Scalars['String'] | null;
  total_quantity: Scalars['Int'] | null;
  /** An object relationship */
  turnover_invoice_validation_status: turnover_invoice_validation_status | null;
  /** An object relationship */
  turnoverinvoice_detail: turnoverinvoice_details | null;
  /** An array relationship */
  turnoverinvoice_lines: turnoverinvoice_line[];
  /** An aggregate relationship */
  turnoverinvoice_lines_aggregate: turnoverinvoice_line_aggregate;
  updated_at: Scalars['timestamp'] | null;
  validationStatus: turnover_invoice_validation_status_enum | null;
  workspaceId: Scalars['String'];
  __typename: 'turnoverinvoice';
}

/** aggregated selection of "turnoverinvoice" */
export interface turnoverinvoice_aggregate {
  aggregate: turnoverinvoice_aggregate_fields | null;
  nodes: turnoverinvoice[];
  __typename: 'turnoverinvoice_aggregate';
}

/** aggregate fields of "turnoverinvoice" */
export interface turnoverinvoice_aggregate_fields {
  avg: turnoverinvoice_avg_fields | null;
  count: Scalars['Int'];
  max: turnoverinvoice_max_fields | null;
  min: turnoverinvoice_min_fields | null;
  stddev: turnoverinvoice_stddev_fields | null;
  stddev_pop: turnoverinvoice_stddev_pop_fields | null;
  stddev_samp: turnoverinvoice_stddev_samp_fields | null;
  sum: turnoverinvoice_sum_fields | null;
  var_pop: turnoverinvoice_var_pop_fields | null;
  var_samp: turnoverinvoice_var_samp_fields | null;
  variance: turnoverinvoice_variance_fields | null;
  __typename: 'turnoverinvoice_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnoverinvoice_avg_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_avg_fields';
}

/** unique or primary key constraints on table "turnoverinvoice" */
export type turnoverinvoice_constraint = 'turnoverinvoice_pkey';

/** columns and relationships of "turnoverinvoice_details" */
export interface turnoverinvoice_details {
  ack_date: Scalars['date'] | null;
  ack_no: Scalars['String'] | null;
  bank_details: Scalars['json'] | null;
  buyerdetails: Scalars['json'] | null;
  company_name: Scalars['String'] | null;
  created_at: Scalars['timestamp'] | null;
  dispatch_date: Scalars['date'] | null;
  dispatch_details: Scalars['json'] | null;
  distributordetails: Scalars['json'] | null;
  eWayBillNo: Scalars['String'] | null;
  id: Scalars['uuid'];
  invoice_id: Scalars['uuid'];
  irn_number: Scalars['String'] | null;
  reverse_charge: Scalars['String'] | null;
  shipping_address: Scalars['json'] | null;
  transporter: Scalars['String'] | null;
  /** An object relationship */
  turnoverinvoice: turnoverinvoice;
  updated_at: Scalars['timestamp'] | null;
  vehicleNo: Scalars['String'] | null;
  __typename: 'turnoverinvoice_details';
}

/** aggregated selection of "turnoverinvoice_details" */
export interface turnoverinvoice_details_aggregate {
  aggregate: turnoverinvoice_details_aggregate_fields | null;
  nodes: turnoverinvoice_details[];
  __typename: 'turnoverinvoice_details_aggregate';
}

/** aggregate fields of "turnoverinvoice_details" */
export interface turnoverinvoice_details_aggregate_fields {
  count: Scalars['Int'];
  max: turnoverinvoice_details_max_fields | null;
  min: turnoverinvoice_details_min_fields | null;
  __typename: 'turnoverinvoice_details_aggregate_fields';
}

/** unique or primary key constraints on table "turnoverinvoice_details" */
export type turnoverinvoice_details_constraint =
  | 'turnoverinvoice_details_invoice_id_key'
  | 'turnoverinvoice_details_pkey';

/** aggregate max on columns */
export interface turnoverinvoice_details_max_fields {
  ack_date: Scalars['date'] | null;
  ack_no: Scalars['String'] | null;
  company_name: Scalars['String'] | null;
  created_at: Scalars['timestamp'] | null;
  dispatch_date: Scalars['date'] | null;
  eWayBillNo: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  invoice_id: Scalars['uuid'] | null;
  irn_number: Scalars['String'] | null;
  reverse_charge: Scalars['String'] | null;
  transporter: Scalars['String'] | null;
  updated_at: Scalars['timestamp'] | null;
  vehicleNo: Scalars['String'] | null;
  __typename: 'turnoverinvoice_details_max_fields';
}

/** aggregate min on columns */
export interface turnoverinvoice_details_min_fields {
  ack_date: Scalars['date'] | null;
  ack_no: Scalars['String'] | null;
  company_name: Scalars['String'] | null;
  created_at: Scalars['timestamp'] | null;
  dispatch_date: Scalars['date'] | null;
  eWayBillNo: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  invoice_id: Scalars['uuid'] | null;
  irn_number: Scalars['String'] | null;
  reverse_charge: Scalars['String'] | null;
  transporter: Scalars['String'] | null;
  updated_at: Scalars['timestamp'] | null;
  vehicleNo: Scalars['String'] | null;
  __typename: 'turnoverinvoice_details_min_fields';
}

/** response of any mutation on the table "turnoverinvoice_details" */
export interface turnoverinvoice_details_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnoverinvoice_details[];
  __typename: 'turnoverinvoice_details_mutation_response';
}

/** select columns of table "turnoverinvoice_details" */
export type turnoverinvoice_details_select_column =
  | 'ack_date'
  | 'ack_no'
  | 'bank_details'
  | 'buyerdetails'
  | 'company_name'
  | 'created_at'
  | 'dispatch_date'
  | 'dispatch_details'
  | 'distributordetails'
  | 'eWayBillNo'
  | 'id'
  | 'invoice_id'
  | 'irn_number'
  | 'reverse_charge'
  | 'shipping_address'
  | 'transporter'
  | 'updated_at'
  | 'vehicleNo';

/** update columns of table "turnoverinvoice_details" */
export type turnoverinvoice_details_update_column =
  | 'ack_date'
  | 'ack_no'
  | 'bank_details'
  | 'buyerdetails'
  | 'company_name'
  | 'created_at'
  | 'dispatch_date'
  | 'dispatch_details'
  | 'distributordetails'
  | 'eWayBillNo'
  | 'id'
  | 'invoice_id'
  | 'irn_number'
  | 'reverse_charge'
  | 'shipping_address'
  | 'transporter'
  | 'updated_at'
  | 'vehicleNo';

/** columns and relationships of "turnoverinvoice_history" */
export interface turnoverinvoice_history {
  action: Scalars['String'];
  changed_by: Scalars['String'];
  changed_by_type: Scalars['String'];
  changed_fields: Scalars['jsonb'] | null;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  invoiceid: Scalars['uuid'];
  new_data: Scalars['jsonb'] | null;
  old_data: Scalars['jsonb'] | null;
  __typename: 'turnoverinvoice_history';
}

/** aggregated selection of "turnoverinvoice_history" */
export interface turnoverinvoice_history_aggregate {
  aggregate: turnoverinvoice_history_aggregate_fields | null;
  nodes: turnoverinvoice_history[];
  __typename: 'turnoverinvoice_history_aggregate';
}

/** aggregate fields of "turnoverinvoice_history" */
export interface turnoverinvoice_history_aggregate_fields {
  count: Scalars['Int'];
  max: turnoverinvoice_history_max_fields | null;
  min: turnoverinvoice_history_min_fields | null;
  __typename: 'turnoverinvoice_history_aggregate_fields';
}

/** unique or primary key constraints on table "turnoverinvoice_history" */
export type turnoverinvoice_history_constraint = 'turnoverinvoice_history_pkey';

/** aggregate max on columns */
export interface turnoverinvoice_history_max_fields {
  action: Scalars['String'] | null;
  changed_by: Scalars['String'] | null;
  changed_by_type: Scalars['String'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  invoiceid: Scalars['uuid'] | null;
  __typename: 'turnoverinvoice_history_max_fields';
}

/** aggregate min on columns */
export interface turnoverinvoice_history_min_fields {
  action: Scalars['String'] | null;
  changed_by: Scalars['String'] | null;
  changed_by_type: Scalars['String'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  invoiceid: Scalars['uuid'] | null;
  __typename: 'turnoverinvoice_history_min_fields';
}

/** response of any mutation on the table "turnoverinvoice_history" */
export interface turnoverinvoice_history_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnoverinvoice_history[];
  __typename: 'turnoverinvoice_history_mutation_response';
}

/** select columns of table "turnoverinvoice_history" */
export type turnoverinvoice_history_select_column =
  | 'action'
  | 'changed_by'
  | 'changed_by_type'
  | 'changed_fields'
  | 'created_at'
  | 'id'
  | 'invoiceid'
  | 'new_data'
  | 'old_data';

/** update columns of table "turnoverinvoice_history" */
export type turnoverinvoice_history_update_column =
  | 'action'
  | 'changed_by'
  | 'changed_by_type'
  | 'changed_fields'
  | 'created_at'
  | 'id'
  | 'invoiceid'
  | 'new_data'
  | 'old_data';

/** columns and relationships of "turnoverinvoice_line" */
export interface turnoverinvoice_line {
  cgst: Scalars['numeric'] | null;
  cgst_percentage: Scalars['numeric'] | null;
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  header_discount_amount: Scalars['numeric'] | null;
  header_discount_percentage: Scalars['numeric'] | null;
  hsn_code: Scalars['String'] | null;
  id: Scalars['uuid'];
  igst: Scalars['numeric'] | null;
  igst_percentage: Scalars['numeric'] | null;
  invoice_id: Scalars['uuid'];
  /** An array relationship */
  invoice_line_validation_status: invoice_line_validation_status[];
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate: invoice_line_validation_status_aggregate;
  issues: Scalars['json'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  mapped_product_name: Scalars['String'] | null;
  product_name: Scalars['String'];
  product_variant_id: Scalars['String'] | null;
  quantity: Scalars['Int'];
  remark: Scalars['String'] | null;
  scheme_id: Scalars['uuid'] | null;
  secondary_discount: Scalars['numeric'] | null;
  serial_no: Scalars['Int'] | null;
  sgst: Scalars['numeric'] | null;
  sgst_percentage: Scalars['numeric'] | null;
  sku_code: Scalars['String'] | null;
  status: Scalars['String'] | null;
  taxable_value: Scalars['numeric'] | null;
  total_amount: Scalars['numeric'] | null;
  total_amount_with_tax: Scalars['numeric'] | null;
  /** An object relationship */
  turnover_scheme: turnover_scheme | null;
  /** An object relationship */
  turnoverinvoice: turnoverinvoice;
  unit_price: Scalars['numeric'] | null;
  unit_price_with_tax: Scalars['numeric'] | null;
  uom: Scalars['String'] | null;
  updated_at: Scalars['timestamp'] | null;
  __typename: 'turnoverinvoice_line';
}

/** aggregated selection of "turnoverinvoice_line" */
export interface turnoverinvoice_line_aggregate {
  aggregate: turnoverinvoice_line_aggregate_fields | null;
  nodes: turnoverinvoice_line[];
  __typename: 'turnoverinvoice_line_aggregate';
}

/** aggregate fields of "turnoverinvoice_line" */
export interface turnoverinvoice_line_aggregate_fields {
  avg: turnoverinvoice_line_avg_fields | null;
  count: Scalars['Int'];
  max: turnoverinvoice_line_max_fields | null;
  min: turnoverinvoice_line_min_fields | null;
  stddev: turnoverinvoice_line_stddev_fields | null;
  stddev_pop: turnoverinvoice_line_stddev_pop_fields | null;
  stddev_samp: turnoverinvoice_line_stddev_samp_fields | null;
  sum: turnoverinvoice_line_sum_fields | null;
  var_pop: turnoverinvoice_line_var_pop_fields | null;
  var_samp: turnoverinvoice_line_var_samp_fields | null;
  variance: turnoverinvoice_line_variance_fields | null;
  __typename: 'turnoverinvoice_line_aggregate_fields';
}

/** aggregate avg on columns */
export interface turnoverinvoice_line_avg_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_avg_fields';
}

/** unique or primary key constraints on table "turnoverinvoice_line" */
export type turnoverinvoice_line_constraint = 'turnoverinvoice_line_pkey';

/** aggregate max on columns */
export interface turnoverinvoice_line_max_fields {
  cgst: Scalars['numeric'] | null;
  cgst_percentage: Scalars['numeric'] | null;
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  header_discount_amount: Scalars['numeric'] | null;
  header_discount_percentage: Scalars['numeric'] | null;
  hsn_code: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  igst: Scalars['numeric'] | null;
  igst_percentage: Scalars['numeric'] | null;
  invoice_id: Scalars['uuid'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  mapped_product_name: Scalars['String'] | null;
  product_name: Scalars['String'] | null;
  product_variant_id: Scalars['String'] | null;
  quantity: Scalars['Int'] | null;
  remark: Scalars['String'] | null;
  scheme_id: Scalars['uuid'] | null;
  secondary_discount: Scalars['numeric'] | null;
  serial_no: Scalars['Int'] | null;
  sgst: Scalars['numeric'] | null;
  sgst_percentage: Scalars['numeric'] | null;
  sku_code: Scalars['String'] | null;
  status: Scalars['String'] | null;
  taxable_value: Scalars['numeric'] | null;
  total_amount: Scalars['numeric'] | null;
  total_amount_with_tax: Scalars['numeric'] | null;
  unit_price: Scalars['numeric'] | null;
  unit_price_with_tax: Scalars['numeric'] | null;
  uom: Scalars['String'] | null;
  updated_at: Scalars['timestamp'] | null;
  __typename: 'turnoverinvoice_line_max_fields';
}

/** aggregate min on columns */
export interface turnoverinvoice_line_min_fields {
  cgst: Scalars['numeric'] | null;
  cgst_percentage: Scalars['numeric'] | null;
  contribution: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  header_discount_amount: Scalars['numeric'] | null;
  header_discount_percentage: Scalars['numeric'] | null;
  hsn_code: Scalars['String'] | null;
  id: Scalars['uuid'] | null;
  igst: Scalars['numeric'] | null;
  igst_percentage: Scalars['numeric'] | null;
  invoice_id: Scalars['uuid'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  mapped_product_name: Scalars['String'] | null;
  product_name: Scalars['String'] | null;
  product_variant_id: Scalars['String'] | null;
  quantity: Scalars['Int'] | null;
  remark: Scalars['String'] | null;
  scheme_id: Scalars['uuid'] | null;
  secondary_discount: Scalars['numeric'] | null;
  serial_no: Scalars['Int'] | null;
  sgst: Scalars['numeric'] | null;
  sgst_percentage: Scalars['numeric'] | null;
  sku_code: Scalars['String'] | null;
  status: Scalars['String'] | null;
  taxable_value: Scalars['numeric'] | null;
  total_amount: Scalars['numeric'] | null;
  total_amount_with_tax: Scalars['numeric'] | null;
  unit_price: Scalars['numeric'] | null;
  unit_price_with_tax: Scalars['numeric'] | null;
  uom: Scalars['String'] | null;
  updated_at: Scalars['timestamp'] | null;
  __typename: 'turnoverinvoice_line_min_fields';
}

/** response of any mutation on the table "turnoverinvoice_line" */
export interface turnoverinvoice_line_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnoverinvoice_line[];
  __typename: 'turnoverinvoice_line_mutation_response';
}

/** select columns of table "turnoverinvoice_line" */
export type turnoverinvoice_line_select_column =
  | 'cgst'
  | 'cgst_percentage'
  | 'contribution'
  | 'created_at'
  | 'cumulative_discount'
  | 'discount'
  | 'discount_amount'
  | 'gst_amount'
  | 'gst_percentage'
  | 'header_discount_amount'
  | 'header_discount_percentage'
  | 'hsn_code'
  | 'id'
  | 'igst'
  | 'igst_percentage'
  | 'invoice_id'
  | 'issues'
  | 'lastUpdatedBy'
  | 'mapped_product_name'
  | 'product_name'
  | 'product_variant_id'
  | 'quantity'
  | 'remark'
  | 'scheme_id'
  | 'secondary_discount'
  | 'serial_no'
  | 'sgst'
  | 'sgst_percentage'
  | 'sku_code'
  | 'status'
  | 'taxable_value'
  | 'total_amount'
  | 'total_amount_with_tax'
  | 'unit_price'
  | 'unit_price_with_tax'
  | 'uom'
  | 'updated_at';

/** aggregate stddev on columns */
export interface turnoverinvoice_line_stddev_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnoverinvoice_line_stddev_pop_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnoverinvoice_line_stddev_samp_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnoverinvoice_line_sum_fields {
  cgst: Scalars['numeric'] | null;
  cgst_percentage: Scalars['numeric'] | null;
  contribution: Scalars['numeric'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  header_discount_amount: Scalars['numeric'] | null;
  header_discount_percentage: Scalars['numeric'] | null;
  igst: Scalars['numeric'] | null;
  igst_percentage: Scalars['numeric'] | null;
  quantity: Scalars['Int'] | null;
  secondary_discount: Scalars['numeric'] | null;
  serial_no: Scalars['Int'] | null;
  sgst: Scalars['numeric'] | null;
  sgst_percentage: Scalars['numeric'] | null;
  taxable_value: Scalars['numeric'] | null;
  total_amount: Scalars['numeric'] | null;
  total_amount_with_tax: Scalars['numeric'] | null;
  unit_price: Scalars['numeric'] | null;
  unit_price_with_tax: Scalars['numeric'] | null;
  __typename: 'turnoverinvoice_line_sum_fields';
}

/** update columns of table "turnoverinvoice_line" */
export type turnoverinvoice_line_update_column =
  | 'cgst'
  | 'cgst_percentage'
  | 'contribution'
  | 'created_at'
  | 'cumulative_discount'
  | 'discount'
  | 'discount_amount'
  | 'gst_amount'
  | 'gst_percentage'
  | 'header_discount_amount'
  | 'header_discount_percentage'
  | 'hsn_code'
  | 'id'
  | 'igst'
  | 'igst_percentage'
  | 'invoice_id'
  | 'issues'
  | 'lastUpdatedBy'
  | 'mapped_product_name'
  | 'product_name'
  | 'product_variant_id'
  | 'quantity'
  | 'remark'
  | 'scheme_id'
  | 'secondary_discount'
  | 'serial_no'
  | 'sgst'
  | 'sgst_percentage'
  | 'sku_code'
  | 'status'
  | 'taxable_value'
  | 'total_amount'
  | 'total_amount_with_tax'
  | 'unit_price'
  | 'unit_price_with_tax'
  | 'uom'
  | 'updated_at';

/** aggregate var_pop on columns */
export interface turnoverinvoice_line_var_pop_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnoverinvoice_line_var_samp_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnoverinvoice_line_variance_fields {
  cgst: Scalars['Float'] | null;
  cgst_percentage: Scalars['Float'] | null;
  contribution: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  header_discount_amount: Scalars['Float'] | null;
  header_discount_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  igst_percentage: Scalars['Float'] | null;
  quantity: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  serial_no: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  sgst_percentage: Scalars['Float'] | null;
  taxable_value: Scalars['Float'] | null;
  total_amount: Scalars['Float'] | null;
  total_amount_with_tax: Scalars['Float'] | null;
  unit_price: Scalars['Float'] | null;
  unit_price_with_tax: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_line_variance_fields';
}

/** aggregate max on columns */
export interface turnoverinvoice_max_fields {
  approved_rejected_by: Scalars['String'] | null;
  approved_rejected_by_name: Scalars['String'] | null;
  approved_rejected_date: Scalars['date'] | null;
  buyername: Scalars['String'] | null;
  cess: Scalars['Int'] | null;
  cfa_id: Scalars['String'] | null;
  cgst: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  customerId: Scalars['String'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  freight_charges: Scalars['Int'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  id: Scalars['uuid'] | null;
  igst: Scalars['numeric'] | null;
  invoice_amount: Scalars['numeric'] | null;
  invoice_date: Scalars['date'] | null;
  invoice_file: Scalars['String'][] | null;
  invoice_number: Scalars['String'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  remark: Scalars['String'] | null;
  roundOff: Scalars['numeric'] | null;
  secondary_discount: Scalars['numeric'] | null;
  sellername: Scalars['String'] | null;
  sgst: Scalars['numeric'] | null;
  status: Scalars['String'] | null;
  submittedby: Scalars['String'] | null;
  tax_amount_in_words: Scalars['String'] | null;
  taxableValue: Scalars['numeric'] | null;
  total_amount_in_words: Scalars['String'] | null;
  total_quantity: Scalars['Int'] | null;
  updated_at: Scalars['timestamp'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'turnoverinvoice_max_fields';
}

/** aggregate min on columns */
export interface turnoverinvoice_min_fields {
  approved_rejected_by: Scalars['String'] | null;
  approved_rejected_by_name: Scalars['String'] | null;
  approved_rejected_date: Scalars['date'] | null;
  buyername: Scalars['String'] | null;
  cess: Scalars['Int'] | null;
  cfa_id: Scalars['String'] | null;
  cgst: Scalars['numeric'] | null;
  created_at: Scalars['timestamp'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  customerId: Scalars['String'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  freight_charges: Scalars['Int'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  id: Scalars['uuid'] | null;
  igst: Scalars['numeric'] | null;
  invoice_amount: Scalars['numeric'] | null;
  invoice_date: Scalars['date'] | null;
  invoice_file: Scalars['String'][] | null;
  invoice_number: Scalars['String'] | null;
  lastUpdatedBy: Scalars['String'] | null;
  remark: Scalars['String'] | null;
  roundOff: Scalars['numeric'] | null;
  secondary_discount: Scalars['numeric'] | null;
  sellername: Scalars['String'] | null;
  sgst: Scalars['numeric'] | null;
  status: Scalars['String'] | null;
  submittedby: Scalars['String'] | null;
  tax_amount_in_words: Scalars['String'] | null;
  taxableValue: Scalars['numeric'] | null;
  total_amount_in_words: Scalars['String'] | null;
  total_quantity: Scalars['Int'] | null;
  updated_at: Scalars['timestamp'] | null;
  workspaceId: Scalars['String'] | null;
  __typename: 'turnoverinvoice_min_fields';
}

/** response of any mutation on the table "turnoverinvoice" */
export interface turnoverinvoice_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnoverinvoice[];
  __typename: 'turnoverinvoice_mutation_response';
}

/** select columns of table "turnoverinvoice" */
export type turnoverinvoice_select_column =
  | 'approved_rejected_by'
  | 'approved_rejected_by_name'
  | 'approved_rejected_date'
  | 'buyername'
  | 'cess'
  | 'cfa_id'
  | 'cgst'
  | 'created_at'
  | 'cumulative_discount'
  | 'customerId'
  | 'discount'
  | 'discount_amount'
  | 'evaluate_status'
  | 'freight_charges'
  | 'gst_amount'
  | 'gst_percentage'
  | 'id'
  | 'igst'
  | 'invoice_amount'
  | 'invoice_date'
  | 'invoice_file'
  | 'invoice_number'
  | 'issues'
  | 'lastUpdatedBy'
  | 'remark'
  | 'roundOff'
  | 'secondary_discount'
  | 'sellername'
  | 'sgst'
  | 'status'
  | 'submittedby'
  | 'tax_amount_in_words'
  | 'taxableValue'
  | 'total_amount_in_words'
  | 'total_quantity'
  | 'updated_at'
  | 'validationStatus'
  | 'workspaceId';

/** aggregate stddev on columns */
export interface turnoverinvoice_stddev_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_stddev_fields';
}

/** aggregate stddev_pop on columns */
export interface turnoverinvoice_stddev_pop_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_stddev_pop_fields';
}

/** aggregate stddev_samp on columns */
export interface turnoverinvoice_stddev_samp_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_stddev_samp_fields';
}

/** aggregate sum on columns */
export interface turnoverinvoice_sum_fields {
  cess: Scalars['Int'] | null;
  cgst: Scalars['numeric'] | null;
  cumulative_discount: Scalars['numeric'] | null;
  discount: Scalars['numeric'] | null;
  discount_amount: Scalars['numeric'] | null;
  freight_charges: Scalars['Int'] | null;
  gst_amount: Scalars['numeric'] | null;
  gst_percentage: Scalars['numeric'] | null;
  igst: Scalars['numeric'] | null;
  invoice_amount: Scalars['numeric'] | null;
  roundOff: Scalars['numeric'] | null;
  secondary_discount: Scalars['numeric'] | null;
  sgst: Scalars['numeric'] | null;
  taxableValue: Scalars['numeric'] | null;
  total_quantity: Scalars['Int'] | null;
  __typename: 'turnoverinvoice_sum_fields';
}

/** update columns of table "turnoverinvoice" */
export type turnoverinvoice_update_column =
  | 'approved_rejected_by'
  | 'approved_rejected_by_name'
  | 'approved_rejected_date'
  | 'buyername'
  | 'cess'
  | 'cfa_id'
  | 'cgst'
  | 'created_at'
  | 'cumulative_discount'
  | 'customerId'
  | 'discount'
  | 'discount_amount'
  | 'evaluate_status'
  | 'freight_charges'
  | 'gst_amount'
  | 'gst_percentage'
  | 'id'
  | 'igst'
  | 'invoice_amount'
  | 'invoice_date'
  | 'invoice_file'
  | 'invoice_number'
  | 'issues'
  | 'lastUpdatedBy'
  | 'remark'
  | 'roundOff'
  | 'secondary_discount'
  | 'sellername'
  | 'sgst'
  | 'status'
  | 'submittedby'
  | 'tax_amount_in_words'
  | 'taxableValue'
  | 'total_amount_in_words'
  | 'total_quantity'
  | 'updated_at'
  | 'validationStatus'
  | 'workspaceId';

/** aggregate var_pop on columns */
export interface turnoverinvoice_var_pop_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_var_pop_fields';
}

/** aggregate var_samp on columns */
export interface turnoverinvoice_var_samp_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_var_samp_fields';
}

/** aggregate variance on columns */
export interface turnoverinvoice_variance_fields {
  cess: Scalars['Float'] | null;
  cgst: Scalars['Float'] | null;
  cumulative_discount: Scalars['Float'] | null;
  discount: Scalars['Float'] | null;
  discount_amount: Scalars['Float'] | null;
  freight_charges: Scalars['Float'] | null;
  gst_amount: Scalars['Float'] | null;
  gst_percentage: Scalars['Float'] | null;
  igst: Scalars['Float'] | null;
  invoice_amount: Scalars['Float'] | null;
  roundOff: Scalars['Float'] | null;
  secondary_discount: Scalars['Float'] | null;
  sgst: Scalars['Float'] | null;
  taxableValue: Scalars['Float'] | null;
  total_quantity: Scalars['Float'] | null;
  __typename: 'turnoverinvoice_variance_fields';
}

/** columns and relationships of "turnoverline_history" */
export interface turnoverline_history {
  action: Scalars['String'];
  changed_by: Scalars['String'];
  changed_by_type: Scalars['String'];
  changed_fields: Scalars['jsonb'] | null;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  invoiceid: Scalars['uuid'];
  new_data: Scalars['jsonb'] | null;
  old_data: Scalars['jsonb'] | null;
  __typename: 'turnoverline_history';
}

/** aggregated selection of "turnoverline_history" */
export interface turnoverline_history_aggregate {
  aggregate: turnoverline_history_aggregate_fields | null;
  nodes: turnoverline_history[];
  __typename: 'turnoverline_history_aggregate';
}

/** aggregate fields of "turnoverline_history" */
export interface turnoverline_history_aggregate_fields {
  count: Scalars['Int'];
  max: turnoverline_history_max_fields | null;
  min: turnoverline_history_min_fields | null;
  __typename: 'turnoverline_history_aggregate_fields';
}

/** unique or primary key constraints on table "turnoverline_history" */
export type turnoverline_history_constraint = 'turnoverline_history_pkey';

/** aggregate max on columns */
export interface turnoverline_history_max_fields {
  action: Scalars['String'] | null;
  changed_by: Scalars['String'] | null;
  changed_by_type: Scalars['String'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  invoiceid: Scalars['uuid'] | null;
  __typename: 'turnoverline_history_max_fields';
}

/** aggregate min on columns */
export interface turnoverline_history_min_fields {
  action: Scalars['String'] | null;
  changed_by: Scalars['String'] | null;
  changed_by_type: Scalars['String'] | null;
  created_at: Scalars['timestamptz'] | null;
  id: Scalars['uuid'] | null;
  invoiceid: Scalars['uuid'] | null;
  __typename: 'turnoverline_history_min_fields';
}

/** response of any mutation on the table "turnoverline_history" */
export interface turnoverline_history_mutation_response {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: turnoverline_history[];
  __typename: 'turnoverline_history_mutation_response';
}

/** select columns of table "turnoverline_history" */
export type turnoverline_history_select_column =
  | 'action'
  | 'changed_by'
  | 'changed_by_type'
  | 'changed_fields'
  | 'created_at'
  | 'id'
  | 'invoiceid'
  | 'new_data'
  | 'old_data';

/** update columns of table "turnoverline_history" */
export type turnoverline_history_update_column =
  | 'action'
  | 'changed_by'
  | 'changed_by_type'
  | 'changed_fields'
  | 'created_at'
  | 'id'
  | 'invoiceid'
  | 'new_data'
  | 'old_data';

export type Query = query_root;
export type Mutation = mutation_root;
export type Subscription = subscription_root;

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export interface Boolean_comparison_exp {
  _eq?: Scalars['Boolean'] | null;
  _gt?: Scalars['Boolean'] | null;
  _gte?: Scalars['Boolean'] | null;
  _in?: Scalars['Boolean'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['Boolean'] | null;
  _lte?: Scalars['Boolean'] | null;
  _neq?: Scalars['Boolean'] | null;
  _nin?: Scalars['Boolean'][] | null;
}

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export interface Int_comparison_exp {
  _eq?: Scalars['Int'] | null;
  _gt?: Scalars['Int'] | null;
  _gte?: Scalars['Int'] | null;
  _in?: Scalars['Int'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['Int'] | null;
  _lte?: Scalars['Int'] | null;
  _neq?: Scalars['Int'] | null;
  _nin?: Scalars['Int'][] | null;
}

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export interface String_array_comparison_exp {
  /** is the array contained in the given array value */
  _contained_in?: Scalars['String'][] | null;
  /** does the array contain the given value */
  _contains?: Scalars['String'][] | null;
  _eq?: Scalars['String'][] | null;
  _gt?: Scalars['String'][] | null;
  _gte?: Scalars['String'][] | null;
  _in?: Scalars['String'][][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['String'][] | null;
  _lte?: Scalars['String'][] | null;
  _neq?: Scalars['String'][] | null;
  _nin?: Scalars['String'][][] | null;
}

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export interface String_comparison_exp {
  _eq?: Scalars['String'] | null;
  _gt?: Scalars['String'] | null;
  _gte?: Scalars['String'] | null;
  /** does the column match the given case-insensitive pattern */
  _ilike?: Scalars['String'] | null;
  _in?: Scalars['String'][] | null;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: Scalars['String'] | null;
  _is_null?: Scalars['Boolean'] | null;
  /** does the column match the given pattern */
  _like?: Scalars['String'] | null;
  _lt?: Scalars['String'] | null;
  _lte?: Scalars['String'] | null;
  _neq?: Scalars['String'] | null;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: Scalars['String'] | null;
  _nin?: Scalars['String'][] | null;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: Scalars['String'] | null;
  /** does the column NOT match the given pattern */
  _nlike?: Scalars['String'] | null;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: Scalars['String'] | null;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: Scalars['String'] | null;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: Scalars['String'] | null;
  /** does the column match the given SQL regular expression */
  _similar?: Scalars['String'] | null;
}

/** columns and relationships of "customer_scheme_contribution" */
export interface customer_scheme_contributionGenqlSelection {
  company_name?: boolean | number;
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  created_at?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  scheme_id?: boolean | number;
  /** An object relationship */
  turnover_scheme?: turnover_schemeGenqlSelection;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "customer_scheme_contribution" */
export interface customer_scheme_contribution_aggregateGenqlSelection {
  aggregate?: customer_scheme_contribution_aggregate_fieldsGenqlSelection;
  nodes?: customer_scheme_contributionGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface customer_scheme_contribution_aggregate_bool_exp {
  count?: customer_scheme_contribution_aggregate_bool_exp_count | null;
}

export interface customer_scheme_contribution_aggregate_bool_exp_count {
  arguments?: customer_scheme_contribution_select_column[] | null;
  distinct?: Scalars['Boolean'] | null;
  filter?: customer_scheme_contribution_bool_exp | null;
  predicate: Int_comparison_exp;
}

/** aggregate fields of "customer_scheme_contribution" */
export interface customer_scheme_contribution_aggregate_fieldsGenqlSelection {
  avg?: customer_scheme_contribution_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: customer_scheme_contribution_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: customer_scheme_contribution_max_fieldsGenqlSelection;
  min?: customer_scheme_contribution_min_fieldsGenqlSelection;
  stddev?: customer_scheme_contribution_stddev_fieldsGenqlSelection;
  stddev_pop?: customer_scheme_contribution_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: customer_scheme_contribution_stddev_samp_fieldsGenqlSelection;
  sum?: customer_scheme_contribution_sum_fieldsGenqlSelection;
  var_pop?: customer_scheme_contribution_var_pop_fieldsGenqlSelection;
  var_samp?: customer_scheme_contribution_var_samp_fieldsGenqlSelection;
  variance?: customer_scheme_contribution_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by aggregate values of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_aggregate_order_by {
  avg?: customer_scheme_contribution_avg_order_by | null;
  count?: order_by | null;
  max?: customer_scheme_contribution_max_order_by | null;
  min?: customer_scheme_contribution_min_order_by | null;
  stddev?: customer_scheme_contribution_stddev_order_by | null;
  stddev_pop?: customer_scheme_contribution_stddev_pop_order_by | null;
  stddev_samp?: customer_scheme_contribution_stddev_samp_order_by | null;
  sum?: customer_scheme_contribution_sum_order_by | null;
  var_pop?: customer_scheme_contribution_var_pop_order_by | null;
  var_samp?: customer_scheme_contribution_var_samp_order_by | null;
  variance?: customer_scheme_contribution_variance_order_by | null;
}

/** input type for inserting array relation for remote table "customer_scheme_contribution" */
export interface customer_scheme_contribution_arr_rel_insert_input {
  data: customer_scheme_contribution_insert_input[];
  /** upsert condition */
  on_conflict?: customer_scheme_contribution_on_conflict | null;
}

/** aggregate avg on columns */
export interface customer_scheme_contribution_avg_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by avg() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_avg_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** Boolean expression to filter rows from the table "customer_scheme_contribution". All fields are combined with a logical 'AND'. */
export interface customer_scheme_contribution_bool_exp {
  _and?: customer_scheme_contribution_bool_exp[] | null;
  _not?: customer_scheme_contribution_bool_exp | null;
  _or?: customer_scheme_contribution_bool_exp[] | null;
  company_name?: String_comparison_exp | null;
  contribution?: numeric_comparison_exp | null;
  contribution_sku?: Int_comparison_exp | null;
  created_at?: timestamp_comparison_exp | null;
  customer_id?: String_comparison_exp | null;
  customer_name?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  scheme_id?: uuid_comparison_exp | null;
  turnover_scheme?: turnover_scheme_bool_exp | null;
  workspaceId?: String_comparison_exp | null;
}

/** input type for incrementing numeric columns in table "customer_scheme_contribution" */
export interface customer_scheme_contribution_inc_input {
  contribution?: Scalars['numeric'] | null;
  contribution_sku?: Scalars['Int'] | null;
}

/** input type for inserting data into table "customer_scheme_contribution" */
export interface customer_scheme_contribution_insert_input {
  company_name?: Scalars['String'] | null;
  contribution?: Scalars['numeric'] | null;
  contribution_sku?: Scalars['Int'] | null;
  created_at?: Scalars['timestamp'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  scheme_id?: Scalars['uuid'] | null;
  turnover_scheme?: turnover_scheme_obj_rel_insert_input | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface customer_scheme_contribution_max_fieldsGenqlSelection {
  company_name?: boolean | number;
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  created_at?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  scheme_id?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by max() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_max_order_by {
  company_name?: order_by | null;
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
  created_at?: order_by | null;
  customer_id?: order_by | null;
  customer_name?: order_by | null;
  id?: order_by | null;
  scheme_id?: order_by | null;
  workspaceId?: order_by | null;
}

/** aggregate min on columns */
export interface customer_scheme_contribution_min_fieldsGenqlSelection {
  company_name?: boolean | number;
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  created_at?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  scheme_id?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by min() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_min_order_by {
  company_name?: order_by | null;
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
  created_at?: order_by | null;
  customer_id?: order_by | null;
  customer_name?: order_by | null;
  id?: order_by | null;
  scheme_id?: order_by | null;
  workspaceId?: order_by | null;
}

/** response of any mutation on the table "customer_scheme_contribution" */
export interface customer_scheme_contribution_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: customer_scheme_contributionGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "customer_scheme_contribution" */
export interface customer_scheme_contribution_on_conflict {
  constraint: customer_scheme_contribution_constraint;
  update_columns?: customer_scheme_contribution_update_column[];
  where?: customer_scheme_contribution_bool_exp | null;
}

/** Ordering options when selecting data from "customer_scheme_contribution". */
export interface customer_scheme_contribution_order_by {
  company_name?: order_by | null;
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
  created_at?: order_by | null;
  customer_id?: order_by | null;
  customer_name?: order_by | null;
  id?: order_by | null;
  scheme_id?: order_by | null;
  turnover_scheme?: turnover_scheme_order_by | null;
  workspaceId?: order_by | null;
}

/** primary key columns input for table: customer_scheme_contribution */
export interface customer_scheme_contribution_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "customer_scheme_contribution" */
export interface customer_scheme_contribution_set_input {
  company_name?: Scalars['String'] | null;
  contribution?: Scalars['numeric'] | null;
  contribution_sku?: Scalars['Int'] | null;
  created_at?: Scalars['timestamp'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  scheme_id?: Scalars['uuid'] | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate stddev on columns */
export interface customer_scheme_contribution_stddev_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_stddev_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** aggregate stddev_pop on columns */
export interface customer_scheme_contribution_stddev_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_pop() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_stddev_pop_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** aggregate stddev_samp on columns */
export interface customer_scheme_contribution_stddev_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_samp() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_stddev_samp_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** Streaming cursor of the table "customer_scheme_contribution" */
export interface customer_scheme_contribution_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: customer_scheme_contribution_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface customer_scheme_contribution_stream_cursor_value_input {
  company_name?: Scalars['String'] | null;
  contribution?: Scalars['numeric'] | null;
  contribution_sku?: Scalars['Int'] | null;
  created_at?: Scalars['timestamp'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  scheme_id?: Scalars['uuid'] | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate sum on columns */
export interface customer_scheme_contribution_sum_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by sum() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_sum_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

export interface customer_scheme_contribution_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: customer_scheme_contribution_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: customer_scheme_contribution_set_input | null;
  /** filter the rows which have to be updated */
  where: customer_scheme_contribution_bool_exp;
}

/** aggregate var_pop on columns */
export interface customer_scheme_contribution_var_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_pop() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_var_pop_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** aggregate var_samp on columns */
export interface customer_scheme_contribution_var_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_samp() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_var_samp_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** aggregate variance on columns */
export interface customer_scheme_contribution_variance_fieldsGenqlSelection {
  contribution?: boolean | number;
  contribution_sku?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by variance() on columns of table "customer_scheme_contribution" */
export interface customer_scheme_contribution_variance_order_by {
  contribution?: order_by | null;
  contribution_sku?: order_by | null;
}

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export interface date_comparison_exp {
  _eq?: Scalars['date'] | null;
  _gt?: Scalars['date'] | null;
  _gte?: Scalars['date'] | null;
  _in?: Scalars['date'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['date'] | null;
  _lte?: Scalars['date'] | null;
  _neq?: Scalars['date'] | null;
  _nin?: Scalars['date'][] | null;
}

/** columns and relationships of "invoice_line_validation_status" */
export interface invoice_line_validation_statusGenqlSelection {
  id?: boolean | number;
  is_resolved?: boolean | number;
  line_id?: boolean | number;
  /** An object relationship */
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_statusGenqlSelection;
  validation_status?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "invoice_line_validation_status" */
export interface invoice_line_validation_status_aggregateGenqlSelection {
  aggregate?: invoice_line_validation_status_aggregate_fieldsGenqlSelection;
  nodes?: invoice_line_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface invoice_line_validation_status_aggregate_bool_exp {
  bool_and?: invoice_line_validation_status_aggregate_bool_exp_bool_and | null;
  bool_or?: invoice_line_validation_status_aggregate_bool_exp_bool_or | null;
  count?: invoice_line_validation_status_aggregate_bool_exp_count | null;
}

export interface invoice_line_validation_status_aggregate_bool_exp_bool_and {
  arguments: invoice_line_validation_status_select_column_invoice_line_validation_status_aggregate_bool_exp_bool_and_arguments_columns;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_line_validation_status_bool_exp | null;
  predicate: Boolean_comparison_exp;
}

export interface invoice_line_validation_status_aggregate_bool_exp_bool_or {
  arguments: invoice_line_validation_status_select_column_invoice_line_validation_status_aggregate_bool_exp_bool_or_arguments_columns;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_line_validation_status_bool_exp | null;
  predicate: Boolean_comparison_exp;
}

export interface invoice_line_validation_status_aggregate_bool_exp_count {
  arguments?: invoice_line_validation_status_select_column[] | null;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_line_validation_status_bool_exp | null;
  predicate: Int_comparison_exp;
}

/** aggregate fields of "invoice_line_validation_status" */
export interface invoice_line_validation_status_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: invoice_line_validation_status_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: invoice_line_validation_status_max_fieldsGenqlSelection;
  min?: invoice_line_validation_status_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by aggregate values of table "invoice_line_validation_status" */
export interface invoice_line_validation_status_aggregate_order_by {
  count?: order_by | null;
  max?: invoice_line_validation_status_max_order_by | null;
  min?: invoice_line_validation_status_min_order_by | null;
}

/** input type for inserting array relation for remote table "invoice_line_validation_status" */
export interface invoice_line_validation_status_arr_rel_insert_input {
  data: invoice_line_validation_status_insert_input[];
  /** upsert condition */
  on_conflict?: invoice_line_validation_status_on_conflict | null;
}

/** Boolean expression to filter rows from the table "invoice_line_validation_status". All fields are combined with a logical 'AND'. */
export interface invoice_line_validation_status_bool_exp {
  _and?: invoice_line_validation_status_bool_exp[] | null;
  _not?: invoice_line_validation_status_bool_exp | null;
  _or?: invoice_line_validation_status_bool_exp[] | null;
  id?: uuid_comparison_exp | null;
  is_resolved?: Boolean_comparison_exp | null;
  line_id?: uuid_comparison_exp | null;
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_bool_exp | null;
  validation_status?: turnover_invoice_line_validation_status_enum_comparison_exp | null;
}

/** input type for inserting data into table "invoice_line_validation_status" */
export interface invoice_line_validation_status_insert_input {
  id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  line_id?: Scalars['uuid'] | null;
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_obj_rel_insert_input | null;
  validation_status?: turnover_invoice_line_validation_status_enum | null;
}

/** aggregate max on columns */
export interface invoice_line_validation_status_max_fieldsGenqlSelection {
  id?: boolean | number;
  line_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by max() on columns of table "invoice_line_validation_status" */
export interface invoice_line_validation_status_max_order_by {
  id?: order_by | null;
  line_id?: order_by | null;
}

/** aggregate min on columns */
export interface invoice_line_validation_status_min_fieldsGenqlSelection {
  id?: boolean | number;
  line_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by min() on columns of table "invoice_line_validation_status" */
export interface invoice_line_validation_status_min_order_by {
  id?: order_by | null;
  line_id?: order_by | null;
}

/** response of any mutation on the table "invoice_line_validation_status" */
export interface invoice_line_validation_status_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: invoice_line_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "invoice_line_validation_status" */
export interface invoice_line_validation_status_on_conflict {
  constraint: invoice_line_validation_status_constraint;
  update_columns?: invoice_line_validation_status_update_column[];
  where?: invoice_line_validation_status_bool_exp | null;
}

/** Ordering options when selecting data from "invoice_line_validation_status". */
export interface invoice_line_validation_status_order_by {
  id?: order_by | null;
  is_resolved?: order_by | null;
  line_id?: order_by | null;
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_order_by | null;
  validation_status?: order_by | null;
}

/** primary key columns input for table: invoice_line_validation_status */
export interface invoice_line_validation_status_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "invoice_line_validation_status" */
export interface invoice_line_validation_status_set_input {
  id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  line_id?: Scalars['uuid'] | null;
  validation_status?: turnover_invoice_line_validation_status_enum | null;
}

/** Streaming cursor of the table "invoice_line_validation_status" */
export interface invoice_line_validation_status_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: invoice_line_validation_status_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface invoice_line_validation_status_stream_cursor_value_input {
  id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  line_id?: Scalars['uuid'] | null;
  validation_status?: turnover_invoice_line_validation_status_enum | null;
}

export interface invoice_line_validation_status_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: invoice_line_validation_status_set_input | null;
  /** filter the rows which have to be updated */
  where: invoice_line_validation_status_bool_exp;
}

/** columns and relationships of "invoice_validation_status" */
export interface invoice_validation_statusGenqlSelection {
  id?: boolean | number;
  invoice_id?: boolean | number;
  is_resolved?: boolean | number;
  /** An object relationship */
  turnover_invoice_validation_status?: turnover_invoice_validation_statusGenqlSelection;
  /** An object relationship */
  turnoverinvoice?: turnoverinvoiceGenqlSelection;
  validation_status?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "invoice_validation_status" */
export interface invoice_validation_status_aggregateGenqlSelection {
  aggregate?: invoice_validation_status_aggregate_fieldsGenqlSelection;
  nodes?: invoice_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface invoice_validation_status_aggregate_bool_exp {
  bool_and?: invoice_validation_status_aggregate_bool_exp_bool_and | null;
  bool_or?: invoice_validation_status_aggregate_bool_exp_bool_or | null;
  count?: invoice_validation_status_aggregate_bool_exp_count | null;
}

export interface invoice_validation_status_aggregate_bool_exp_bool_and {
  arguments: invoice_validation_status_select_column_invoice_validation_status_aggregate_bool_exp_bool_and_arguments_columns;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_validation_status_bool_exp | null;
  predicate: Boolean_comparison_exp;
}

export interface invoice_validation_status_aggregate_bool_exp_bool_or {
  arguments: invoice_validation_status_select_column_invoice_validation_status_aggregate_bool_exp_bool_or_arguments_columns;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_validation_status_bool_exp | null;
  predicate: Boolean_comparison_exp;
}

export interface invoice_validation_status_aggregate_bool_exp_count {
  arguments?: invoice_validation_status_select_column[] | null;
  distinct?: Scalars['Boolean'] | null;
  filter?: invoice_validation_status_bool_exp | null;
  predicate: Int_comparison_exp;
}

/** aggregate fields of "invoice_validation_status" */
export interface invoice_validation_status_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: invoice_validation_status_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: invoice_validation_status_max_fieldsGenqlSelection;
  min?: invoice_validation_status_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by aggregate values of table "invoice_validation_status" */
export interface invoice_validation_status_aggregate_order_by {
  count?: order_by | null;
  max?: invoice_validation_status_max_order_by | null;
  min?: invoice_validation_status_min_order_by | null;
}

/** input type for inserting array relation for remote table "invoice_validation_status" */
export interface invoice_validation_status_arr_rel_insert_input {
  data: invoice_validation_status_insert_input[];
  /** upsert condition */
  on_conflict?: invoice_validation_status_on_conflict | null;
}

/** Boolean expression to filter rows from the table "invoice_validation_status". All fields are combined with a logical 'AND'. */
export interface invoice_validation_status_bool_exp {
  _and?: invoice_validation_status_bool_exp[] | null;
  _not?: invoice_validation_status_bool_exp | null;
  _or?: invoice_validation_status_bool_exp[] | null;
  id?: uuid_comparison_exp | null;
  invoice_id?: uuid_comparison_exp | null;
  is_resolved?: Boolean_comparison_exp | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_bool_exp | null;
  turnoverinvoice?: turnoverinvoice_bool_exp | null;
  validation_status?: turnover_invoice_validation_status_enum_comparison_exp | null;
}

/** input type for inserting data into table "invoice_validation_status" */
export interface invoice_validation_status_insert_input {
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_obj_rel_insert_input | null;
  turnoverinvoice?: turnoverinvoice_obj_rel_insert_input | null;
  validation_status?: turnover_invoice_validation_status_enum | null;
}

/** aggregate max on columns */
export interface invoice_validation_status_max_fieldsGenqlSelection {
  id?: boolean | number;
  invoice_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by max() on columns of table "invoice_validation_status" */
export interface invoice_validation_status_max_order_by {
  id?: order_by | null;
  invoice_id?: order_by | null;
}

/** aggregate min on columns */
export interface invoice_validation_status_min_fieldsGenqlSelection {
  id?: boolean | number;
  invoice_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by min() on columns of table "invoice_validation_status" */
export interface invoice_validation_status_min_order_by {
  id?: order_by | null;
  invoice_id?: order_by | null;
}

/** response of any mutation on the table "invoice_validation_status" */
export interface invoice_validation_status_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: invoice_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "invoice_validation_status" */
export interface invoice_validation_status_on_conflict {
  constraint: invoice_validation_status_constraint;
  update_columns?: invoice_validation_status_update_column[];
  where?: invoice_validation_status_bool_exp | null;
}

/** Ordering options when selecting data from "invoice_validation_status". */
export interface invoice_validation_status_order_by {
  id?: order_by | null;
  invoice_id?: order_by | null;
  is_resolved?: order_by | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_order_by | null;
  turnoverinvoice?: turnoverinvoice_order_by | null;
  validation_status?: order_by | null;
}

/** primary key columns input for table: invoice_validation_status */
export interface invoice_validation_status_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "invoice_validation_status" */
export interface invoice_validation_status_set_input {
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  validation_status?: turnover_invoice_validation_status_enum | null;
}

/** Streaming cursor of the table "invoice_validation_status" */
export interface invoice_validation_status_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: invoice_validation_status_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface invoice_validation_status_stream_cursor_value_input {
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  is_resolved?: Scalars['Boolean'] | null;
  validation_status?: turnover_invoice_validation_status_enum | null;
}

export interface invoice_validation_status_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: invoice_validation_status_set_input | null;
  /** filter the rows which have to be updated */
  where: invoice_validation_status_bool_exp;
}

/** Boolean expression to compare columns of type "json". All fields are combined with logical 'AND'. */
export interface json_comparison_exp {
  _eq?: Scalars['json'] | null;
  _gt?: Scalars['json'] | null;
  _gte?: Scalars['json'] | null;
  _in?: Scalars['json'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['json'] | null;
  _lte?: Scalars['json'] | null;
  _neq?: Scalars['json'] | null;
  _nin?: Scalars['json'][] | null;
}

export interface jsonb_cast_exp {
  String?: String_comparison_exp | null;
}

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export interface jsonb_comparison_exp {
  _cast?: jsonb_cast_exp | null;
  /** is the column contained in the given json value */
  _contained_in?: Scalars['jsonb'] | null;
  /** does the column contain the given json value at the top level */
  _contains?: Scalars['jsonb'] | null;
  _eq?: Scalars['jsonb'] | null;
  _gt?: Scalars['jsonb'] | null;
  _gte?: Scalars['jsonb'] | null;
  /** does the string exist as a top-level key in the column */
  _has_key?: Scalars['String'] | null;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: Scalars['String'][] | null;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: Scalars['String'][] | null;
  _in?: Scalars['jsonb'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['jsonb'] | null;
  _lte?: Scalars['jsonb'] | null;
  _neq?: Scalars['jsonb'] | null;
  _nin?: Scalars['jsonb'][] | null;
}

/** mutation root */
export interface mutation_rootGenqlSelection {
  /** delete data from the table: "customer_scheme_contribution" */
  delete_customer_scheme_contribution?: customer_scheme_contribution_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: customer_scheme_contribution_bool_exp;
    };
  };
  /** delete single row from the table: "customer_scheme_contribution" */
  delete_customer_scheme_contribution_by_pk?: customer_scheme_contributionGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "invoice_line_validation_status" */
  delete_invoice_line_validation_status?: invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: invoice_line_validation_status_bool_exp;
    };
  };
  /** delete single row from the table: "invoice_line_validation_status" */
  delete_invoice_line_validation_status_by_pk?: invoice_line_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "invoice_validation_status" */
  delete_invoice_validation_status?: invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: invoice_validation_status_bool_exp;
    };
  };
  /** delete single row from the table: "invoice_validation_status" */
  delete_invoice_validation_status_by_pk?: invoice_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "scheme_rule_type" */
  delete_scheme_rule_type?: scheme_rule_type_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: scheme_rule_type_bool_exp;
    };
  };
  /** delete single row from the table: "scheme_rule_type" */
  delete_scheme_rule_type_by_pk?: scheme_rule_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** delete data from the table: "turnover_customer" */
  delete_turnover_customer?: turnover_customer_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_customer_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_customer" */
  delete_turnover_customer_by_pk?: turnover_customerGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnover_invoice_line_validation_status" */
  delete_turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_invoice_line_validation_status_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_invoice_line_validation_status" */
  delete_turnover_invoice_line_validation_status_by_pk?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** delete data from the table: "turnover_invoice_validation_status" */
  delete_turnover_invoice_validation_status?: turnover_invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_invoice_validation_status_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_invoice_validation_status" */
  delete_turnover_invoice_validation_status_by_pk?: turnover_invoice_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** delete data from the table: "turnover_scheme" */
  delete_turnover_scheme?: turnover_scheme_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_scheme_bool_exp;
    };
  };
  /** delete data from the table: "turnover_scheme_actions" */
  delete_turnover_scheme_actions?: turnover_scheme_actions_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_scheme_actions_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_scheme_actions" */
  delete_turnover_scheme_actions_by_pk?: turnover_scheme_actionsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete single row from the table: "turnover_scheme" */
  delete_turnover_scheme_by_pk?: turnover_schemeGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnover_scheme_slabs" */
  delete_turnover_scheme_slabs?: turnover_scheme_slabs_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_scheme_slabs_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_scheme_slabs" */
  delete_turnover_scheme_slabs_by_pk?: turnover_scheme_slabsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnover_scheme_type" */
  delete_turnover_scheme_type?: turnover_scheme_type_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnover_scheme_type_bool_exp;
    };
  };
  /** delete single row from the table: "turnover_scheme_type" */
  delete_turnover_scheme_type_by_pk?: turnover_scheme_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** delete data from the table: "turnoverinvoice" */
  delete_turnoverinvoice?: turnoverinvoice_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnoverinvoice_bool_exp;
    };
  };
  /** delete single row from the table: "turnoverinvoice" */
  delete_turnoverinvoice_by_pk?: turnoverinvoiceGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnoverinvoice_details" */
  delete_turnoverinvoice_details?: turnoverinvoice_details_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnoverinvoice_details_bool_exp;
    };
  };
  /** delete single row from the table: "turnoverinvoice_details" */
  delete_turnoverinvoice_details_by_pk?: turnoverinvoice_detailsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnoverinvoice_history" */
  delete_turnoverinvoice_history?: turnoverinvoice_history_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnoverinvoice_history_bool_exp;
    };
  };
  /** delete single row from the table: "turnoverinvoice_history" */
  delete_turnoverinvoice_history_by_pk?: turnoverinvoice_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnoverinvoice_line" */
  delete_turnoverinvoice_line?: turnoverinvoice_line_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnoverinvoice_line_bool_exp;
    };
  };
  /** delete single row from the table: "turnoverinvoice_line" */
  delete_turnoverinvoice_line_by_pk?: turnoverinvoice_lineGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** delete data from the table: "turnoverline_history" */
  delete_turnoverline_history?: turnoverline_history_mutation_responseGenqlSelection & {
    __args: {
      /** filter the rows which have to be deleted */
      where: turnoverline_history_bool_exp;
    };
  };
  /** delete single row from the table: "turnoverline_history" */
  delete_turnoverline_history_by_pk?: turnoverline_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** insert data into the table: "customer_scheme_contribution" */
  insert_customer_scheme_contribution?: customer_scheme_contribution_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: customer_scheme_contribution_insert_input[];
      /** upsert condition */
      on_conflict?: customer_scheme_contribution_on_conflict | null;
    };
  };
  /** insert a single row into the table: "customer_scheme_contribution" */
  insert_customer_scheme_contribution_one?: customer_scheme_contributionGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: customer_scheme_contribution_insert_input;
      /** upsert condition */
      on_conflict?: customer_scheme_contribution_on_conflict | null;
    };
  };
  /** insert data into the table: "invoice_line_validation_status" */
  insert_invoice_line_validation_status?: invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: invoice_line_validation_status_insert_input[];
      /** upsert condition */
      on_conflict?: invoice_line_validation_status_on_conflict | null;
    };
  };
  /** insert a single row into the table: "invoice_line_validation_status" */
  insert_invoice_line_validation_status_one?: invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: invoice_line_validation_status_insert_input;
      /** upsert condition */
      on_conflict?: invoice_line_validation_status_on_conflict | null;
    };
  };
  /** insert data into the table: "invoice_validation_status" */
  insert_invoice_validation_status?: invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: invoice_validation_status_insert_input[];
      /** upsert condition */
      on_conflict?: invoice_validation_status_on_conflict | null;
    };
  };
  /** insert a single row into the table: "invoice_validation_status" */
  insert_invoice_validation_status_one?: invoice_validation_statusGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: invoice_validation_status_insert_input;
      /** upsert condition */
      on_conflict?: invoice_validation_status_on_conflict | null;
    };
  };
  /** insert data into the table: "scheme_rule_type" */
  insert_scheme_rule_type?: scheme_rule_type_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: scheme_rule_type_insert_input[];
      /** upsert condition */
      on_conflict?: scheme_rule_type_on_conflict | null;
    };
  };
  /** insert a single row into the table: "scheme_rule_type" */
  insert_scheme_rule_type_one?: scheme_rule_typeGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: scheme_rule_type_insert_input;
      /** upsert condition */
      on_conflict?: scheme_rule_type_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_customer" */
  insert_turnover_customer?: turnover_customer_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_customer_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_customer_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_customer" */
  insert_turnover_customer_one?: turnover_customerGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_customer_insert_input;
      /** upsert condition */
      on_conflict?: turnover_customer_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_invoice_line_validation_status" */
  insert_turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_invoice_line_validation_status_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_invoice_line_validation_status_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_invoice_line_validation_status" */
  insert_turnover_invoice_line_validation_status_one?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_invoice_line_validation_status_insert_input;
      /** upsert condition */
      on_conflict?: turnover_invoice_line_validation_status_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_invoice_validation_status" */
  insert_turnover_invoice_validation_status?: turnover_invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_invoice_validation_status_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_invoice_validation_status_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_invoice_validation_status" */
  insert_turnover_invoice_validation_status_one?: turnover_invoice_validation_statusGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_invoice_validation_status_insert_input;
      /** upsert condition */
      on_conflict?: turnover_invoice_validation_status_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_scheme" */
  insert_turnover_scheme?: turnover_scheme_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_scheme_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_scheme_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_scheme_actions" */
  insert_turnover_scheme_actions?: turnover_scheme_actions_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_scheme_actions_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_scheme_actions_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_scheme_actions" */
  insert_turnover_scheme_actions_one?: turnover_scheme_actionsGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_scheme_actions_insert_input;
      /** upsert condition */
      on_conflict?: turnover_scheme_actions_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_scheme" */
  insert_turnover_scheme_one?: turnover_schemeGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_scheme_insert_input;
      /** upsert condition */
      on_conflict?: turnover_scheme_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_scheme_slabs" */
  insert_turnover_scheme_slabs?: turnover_scheme_slabs_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_scheme_slabs_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_scheme_slabs_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_scheme_slabs" */
  insert_turnover_scheme_slabs_one?: turnover_scheme_slabsGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_scheme_slabs_insert_input;
      /** upsert condition */
      on_conflict?: turnover_scheme_slabs_on_conflict | null;
    };
  };
  /** insert data into the table: "turnover_scheme_type" */
  insert_turnover_scheme_type?: turnover_scheme_type_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnover_scheme_type_insert_input[];
      /** upsert condition */
      on_conflict?: turnover_scheme_type_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnover_scheme_type" */
  insert_turnover_scheme_type_one?: turnover_scheme_typeGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnover_scheme_type_insert_input;
      /** upsert condition */
      on_conflict?: turnover_scheme_type_on_conflict | null;
    };
  };
  /** insert data into the table: "turnoverinvoice" */
  insert_turnoverinvoice?: turnoverinvoice_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnoverinvoice_insert_input[];
      /** upsert condition */
      on_conflict?: turnoverinvoice_on_conflict | null;
    };
  };
  /** insert data into the table: "turnoverinvoice_details" */
  insert_turnoverinvoice_details?: turnoverinvoice_details_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnoverinvoice_details_insert_input[];
      /** upsert condition */
      on_conflict?: turnoverinvoice_details_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnoverinvoice_details" */
  insert_turnoverinvoice_details_one?: turnoverinvoice_detailsGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnoverinvoice_details_insert_input;
      /** upsert condition */
      on_conflict?: turnoverinvoice_details_on_conflict | null;
    };
  };
  /** insert data into the table: "turnoverinvoice_history" */
  insert_turnoverinvoice_history?: turnoverinvoice_history_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnoverinvoice_history_insert_input[];
      /** upsert condition */
      on_conflict?: turnoverinvoice_history_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnoverinvoice_history" */
  insert_turnoverinvoice_history_one?: turnoverinvoice_historyGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnoverinvoice_history_insert_input;
      /** upsert condition */
      on_conflict?: turnoverinvoice_history_on_conflict | null;
    };
  };
  /** insert data into the table: "turnoverinvoice_line" */
  insert_turnoverinvoice_line?: turnoverinvoice_line_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnoverinvoice_line_insert_input[];
      /** upsert condition */
      on_conflict?: turnoverinvoice_line_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnoverinvoice_line" */
  insert_turnoverinvoice_line_one?: turnoverinvoice_lineGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnoverinvoice_line_insert_input;
      /** upsert condition */
      on_conflict?: turnoverinvoice_line_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnoverinvoice" */
  insert_turnoverinvoice_one?: turnoverinvoiceGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnoverinvoice_insert_input;
      /** upsert condition */
      on_conflict?: turnoverinvoice_on_conflict | null;
    };
  };
  /** insert data into the table: "turnoverline_history" */
  insert_turnoverline_history?: turnoverline_history_mutation_responseGenqlSelection & {
    __args: {
      /** the rows to be inserted */
      objects: turnoverline_history_insert_input[];
      /** upsert condition */
      on_conflict?: turnoverline_history_on_conflict | null;
    };
  };
  /** insert a single row into the table: "turnoverline_history" */
  insert_turnoverline_history_one?: turnoverline_historyGenqlSelection & {
    __args: {
      /** the row to be inserted */
      object: turnoverline_history_insert_input;
      /** upsert condition */
      on_conflict?: turnoverline_history_on_conflict | null;
    };
  };
  /** update data of the table: "customer_scheme_contribution" */
  update_customer_scheme_contribution?: customer_scheme_contribution_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: customer_scheme_contribution_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: customer_scheme_contribution_set_input | null;
      /** filter the rows which have to be updated */
      where: customer_scheme_contribution_bool_exp;
    };
  };
  /** update single row of the table: "customer_scheme_contribution" */
  update_customer_scheme_contribution_by_pk?: customer_scheme_contributionGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: customer_scheme_contribution_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: customer_scheme_contribution_set_input | null;
      pk_columns: customer_scheme_contribution_pk_columns_input;
    };
  };
  /** update multiples rows of table: "customer_scheme_contribution" */
  update_customer_scheme_contribution_many?: customer_scheme_contribution_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: customer_scheme_contribution_updates[];
    };
  };
  /** update data of the table: "invoice_line_validation_status" */
  update_invoice_line_validation_status?: invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: invoice_line_validation_status_set_input | null;
      /** filter the rows which have to be updated */
      where: invoice_line_validation_status_bool_exp;
    };
  };
  /** update single row of the table: "invoice_line_validation_status" */
  update_invoice_line_validation_status_by_pk?: invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: invoice_line_validation_status_set_input | null;
      pk_columns: invoice_line_validation_status_pk_columns_input;
    };
  };
  /** update multiples rows of table: "invoice_line_validation_status" */
  update_invoice_line_validation_status_many?: invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: invoice_line_validation_status_updates[];
    };
  };
  /** update data of the table: "invoice_validation_status" */
  update_invoice_validation_status?: invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: invoice_validation_status_set_input | null;
      /** filter the rows which have to be updated */
      where: invoice_validation_status_bool_exp;
    };
  };
  /** update single row of the table: "invoice_validation_status" */
  update_invoice_validation_status_by_pk?: invoice_validation_statusGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: invoice_validation_status_set_input | null;
      pk_columns: invoice_validation_status_pk_columns_input;
    };
  };
  /** update multiples rows of table: "invoice_validation_status" */
  update_invoice_validation_status_many?: invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: invoice_validation_status_updates[];
    };
  };
  /** update data of the table: "scheme_rule_type" */
  update_scheme_rule_type?: scheme_rule_type_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: scheme_rule_type_set_input | null;
      /** filter the rows which have to be updated */
      where: scheme_rule_type_bool_exp;
    };
  };
  /** update single row of the table: "scheme_rule_type" */
  update_scheme_rule_type_by_pk?: scheme_rule_typeGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: scheme_rule_type_set_input | null;
      pk_columns: scheme_rule_type_pk_columns_input;
    };
  };
  /** update multiples rows of table: "scheme_rule_type" */
  update_scheme_rule_type_many?: scheme_rule_type_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: scheme_rule_type_updates[];
    };
  };
  /** update data of the table: "turnover_customer" */
  update_turnover_customer?: turnover_customer_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_customer_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_customer_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_customer_bool_exp;
    };
  };
  /** update single row of the table: "turnover_customer" */
  update_turnover_customer_by_pk?: turnover_customerGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_customer_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_customer_set_input | null;
      pk_columns: turnover_customer_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_customer" */
  update_turnover_customer_many?: turnover_customer_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_customer_updates[];
    };
  };
  /** update data of the table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status?: turnover_invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_invoice_line_validation_status_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_invoice_line_validation_status_bool_exp;
    };
  };
  /** update single row of the table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status_by_pk?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_invoice_line_validation_status_set_input | null;
      pk_columns: turnover_invoice_line_validation_status_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_invoice_line_validation_status" */
  update_turnover_invoice_line_validation_status_many?: turnover_invoice_line_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_invoice_line_validation_status_updates[];
    };
  };
  /** update data of the table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status?: turnover_invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_invoice_validation_status_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_invoice_validation_status_bool_exp;
    };
  };
  /** update single row of the table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status_by_pk?: turnover_invoice_validation_statusGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_invoice_validation_status_set_input | null;
      pk_columns: turnover_invoice_validation_status_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_invoice_validation_status" */
  update_turnover_invoice_validation_status_many?: turnover_invoice_validation_status_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_invoice_validation_status_updates[];
    };
  };
  /** update data of the table: "turnover_scheme" */
  update_turnover_scheme?: turnover_scheme_mutation_responseGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnover_scheme_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnover_scheme_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnover_scheme_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnover_scheme_delete_key_input | null;
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_inc_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnover_scheme_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_scheme_bool_exp;
    };
  };
  /** update data of the table: "turnover_scheme_actions" */
  update_turnover_scheme_actions?: turnover_scheme_actions_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_actions_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_actions_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_scheme_actions_bool_exp;
    };
  };
  /** update single row of the table: "turnover_scheme_actions" */
  update_turnover_scheme_actions_by_pk?: turnover_scheme_actionsGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_actions_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_actions_set_input | null;
      pk_columns: turnover_scheme_actions_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_scheme_actions" */
  update_turnover_scheme_actions_many?: turnover_scheme_actions_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_scheme_actions_updates[];
    };
  };
  /** update single row of the table: "turnover_scheme" */
  update_turnover_scheme_by_pk?: turnover_schemeGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnover_scheme_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnover_scheme_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnover_scheme_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnover_scheme_delete_key_input | null;
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_inc_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnover_scheme_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_set_input | null;
      pk_columns: turnover_scheme_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_scheme" */
  update_turnover_scheme_many?: turnover_scheme_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_scheme_updates[];
    };
  };
  /** update data of the table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs?: turnover_scheme_slabs_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_slabs_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_slabs_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_scheme_slabs_bool_exp;
    };
  };
  /** update single row of the table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs_by_pk?: turnover_scheme_slabsGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnover_scheme_slabs_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_slabs_set_input | null;
      pk_columns: turnover_scheme_slabs_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_scheme_slabs" */
  update_turnover_scheme_slabs_many?: turnover_scheme_slabs_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_scheme_slabs_updates[];
    };
  };
  /** update data of the table: "turnover_scheme_type" */
  update_turnover_scheme_type?: turnover_scheme_type_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_type_set_input | null;
      /** filter the rows which have to be updated */
      where: turnover_scheme_type_bool_exp;
    };
  };
  /** update single row of the table: "turnover_scheme_type" */
  update_turnover_scheme_type_by_pk?: turnover_scheme_typeGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnover_scheme_type_set_input | null;
      pk_columns: turnover_scheme_type_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnover_scheme_type" */
  update_turnover_scheme_type_many?: turnover_scheme_type_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnover_scheme_type_updates[];
    };
  };
  /** update data of the table: "turnoverinvoice" */
  update_turnoverinvoice?: turnoverinvoice_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnoverinvoice_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_set_input | null;
      /** filter the rows which have to be updated */
      where: turnoverinvoice_bool_exp;
    };
  };
  /** update single row of the table: "turnoverinvoice" */
  update_turnoverinvoice_by_pk?: turnoverinvoiceGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnoverinvoice_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_set_input | null;
      pk_columns: turnoverinvoice_pk_columns_input;
    };
  };
  /** update data of the table: "turnoverinvoice_details" */
  update_turnoverinvoice_details?: turnoverinvoice_details_mutation_responseGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_details_set_input | null;
      /** filter the rows which have to be updated */
      where: turnoverinvoice_details_bool_exp;
    };
  };
  /** update single row of the table: "turnoverinvoice_details" */
  update_turnoverinvoice_details_by_pk?: turnoverinvoice_detailsGenqlSelection & {
    __args: {
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_details_set_input | null;
      pk_columns: turnoverinvoice_details_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnoverinvoice_details" */
  update_turnoverinvoice_details_many?: turnoverinvoice_details_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnoverinvoice_details_updates[];
    };
  };
  /** update data of the table: "turnoverinvoice_history" */
  update_turnoverinvoice_history?: turnoverinvoice_history_mutation_responseGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnoverinvoice_history_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnoverinvoice_history_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnoverinvoice_history_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnoverinvoice_history_delete_key_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnoverinvoice_history_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_history_set_input | null;
      /** filter the rows which have to be updated */
      where: turnoverinvoice_history_bool_exp;
    };
  };
  /** update single row of the table: "turnoverinvoice_history" */
  update_turnoverinvoice_history_by_pk?: turnoverinvoice_historyGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnoverinvoice_history_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnoverinvoice_history_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnoverinvoice_history_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnoverinvoice_history_delete_key_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnoverinvoice_history_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_history_set_input | null;
      pk_columns: turnoverinvoice_history_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnoverinvoice_history" */
  update_turnoverinvoice_history_many?: turnoverinvoice_history_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnoverinvoice_history_updates[];
    };
  };
  /** update data of the table: "turnoverinvoice_line" */
  update_turnoverinvoice_line?: turnoverinvoice_line_mutation_responseGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnoverinvoice_line_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_line_set_input | null;
      /** filter the rows which have to be updated */
      where: turnoverinvoice_line_bool_exp;
    };
  };
  /** update single row of the table: "turnoverinvoice_line" */
  update_turnoverinvoice_line_by_pk?: turnoverinvoice_lineGenqlSelection & {
    __args: {
      /** increments the numeric columns with given value of the filtered values */
      _inc?: turnoverinvoice_line_inc_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverinvoice_line_set_input | null;
      pk_columns: turnoverinvoice_line_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnoverinvoice_line" */
  update_turnoverinvoice_line_many?: turnoverinvoice_line_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnoverinvoice_line_updates[];
    };
  };
  /** update multiples rows of table: "turnoverinvoice" */
  update_turnoverinvoice_many?: turnoverinvoice_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnoverinvoice_updates[];
    };
  };
  /** update data of the table: "turnoverline_history" */
  update_turnoverline_history?: turnoverline_history_mutation_responseGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnoverline_history_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnoverline_history_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnoverline_history_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnoverline_history_delete_key_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnoverline_history_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverline_history_set_input | null;
      /** filter the rows which have to be updated */
      where: turnoverline_history_bool_exp;
    };
  };
  /** update single row of the table: "turnoverline_history" */
  update_turnoverline_history_by_pk?: turnoverline_historyGenqlSelection & {
    __args: {
      /** append existing jsonb value of filtered columns with new jsonb value */
      _append?: turnoverline_history_append_input | null;
      /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
      _delete_at_path?: turnoverline_history_delete_at_path_input | null;
      /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
      _delete_elem?: turnoverline_history_delete_elem_input | null;
      /** delete key/value pair or string element. key/value pairs are matched based on their key value */
      _delete_key?: turnoverline_history_delete_key_input | null;
      /** prepend existing jsonb value of filtered columns with new jsonb value */
      _prepend?: turnoverline_history_prepend_input | null;
      /** sets the columns of the filtered rows to the given values */
      _set?: turnoverline_history_set_input | null;
      pk_columns: turnoverline_history_pk_columns_input;
    };
  };
  /** update multiples rows of table: "turnoverline_history" */
  update_turnoverline_history_many?: turnoverline_history_mutation_responseGenqlSelection & {
    __args: {
      /** updates to execute, in order */
      updates: turnoverline_history_updates[];
    };
  };
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export interface numeric_comparison_exp {
  _eq?: Scalars['numeric'] | null;
  _gt?: Scalars['numeric'] | null;
  _gte?: Scalars['numeric'] | null;
  _in?: Scalars['numeric'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['numeric'] | null;
  _lte?: Scalars['numeric'] | null;
  _neq?: Scalars['numeric'] | null;
  _nin?: Scalars['numeric'][] | null;
}

export interface query_rootGenqlSelection {
  /** fetch data from the table: "customer_scheme_contribution" */
  customer_scheme_contribution?: customer_scheme_contributionGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "customer_scheme_contribution" */
  customer_scheme_contribution_aggregate?: customer_scheme_contribution_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** fetch data from the table: "customer_scheme_contribution" using primary key columns */
  customer_scheme_contribution_by_pk?: customer_scheme_contributionGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** An array relationship */
  invoice_line_validation_status?: invoice_line_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate?: invoice_line_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "invoice_line_validation_status" using primary key columns */
  invoice_line_validation_status_by_pk?: invoice_line_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** An array relationship */
  invoice_validation_status?: invoice_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_validation_status_aggregate?: invoice_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "invoice_validation_status" using primary key columns */
  invoice_validation_status_by_pk?: invoice_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "scheme_rule_type" */
  scheme_rule_type?: scheme_rule_typeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: scheme_rule_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: scheme_rule_type_order_by[] | null;
      /** filter the rows returned */
      where?: scheme_rule_type_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "scheme_rule_type" */
  scheme_rule_type_aggregate?: scheme_rule_type_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: scheme_rule_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: scheme_rule_type_order_by[] | null;
      /** filter the rows returned */
      where?: scheme_rule_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "scheme_rule_type" using primary key columns */
  scheme_rule_type_by_pk?: scheme_rule_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table: "turnover_customer" */
  turnover_customer?: turnover_customerGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_customer_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_customer_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_customer_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_customer" */
  turnover_customer_aggregate?: turnover_customer_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_customer_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_customer_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_customer_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_customer" using primary key columns */
  turnover_customer_by_pk?: turnover_customerGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?:
        | turnover_invoice_line_validation_status_select_column[]
        | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_aggregate?: turnover_invoice_line_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?:
        | turnover_invoice_line_validation_status_select_column[]
        | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_line_validation_status" using primary key columns */
  turnover_invoice_line_validation_status_by_pk?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status?: turnover_invoice_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_aggregate?: turnover_invoice_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_validation_status" using primary key columns */
  turnover_invoice_validation_status_by_pk?: turnover_invoice_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table: "turnover_scheme" */
  turnover_scheme?: turnover_schemeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_bool_exp | null;
    };
  };
  /** An array relationship */
  turnover_scheme_actions?: turnover_scheme_actionsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate?: turnover_scheme_actions_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_actions" using primary key columns */
  turnover_scheme_actions_by_pk?: turnover_scheme_actionsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch aggregated fields from the table: "turnover_scheme" */
  turnover_scheme_aggregate?: turnover_scheme_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme" using primary key columns */
  turnover_scheme_by_pk?: turnover_schemeGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs?: turnover_scheme_slabsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_slabs_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_slabs_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_slabs_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs_aggregate?: turnover_scheme_slabs_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_slabs_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_slabs_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_slabs_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_slabs" using primary key columns */
  turnover_scheme_slabs_by_pk?: turnover_scheme_slabsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnover_scheme_type" */
  turnover_scheme_type?: turnover_scheme_typeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_type_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_type_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_scheme_type" */
  turnover_scheme_type_aggregate?: turnover_scheme_type_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_type_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_type" using primary key columns */
  turnover_scheme_type_by_pk?: turnover_scheme_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table: "turnoverinvoice" */
  turnoverinvoice?: turnoverinvoiceGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice" */
  turnoverinvoice_aggregate?: turnoverinvoice_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice" using primary key columns */
  turnoverinvoice_by_pk?: turnoverinvoiceGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnoverinvoice_details" */
  turnoverinvoice_details?: turnoverinvoice_detailsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_details_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_details_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_details_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_details" */
  turnoverinvoice_details_aggregate?: turnoverinvoice_details_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_details_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_details_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_details_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_details" using primary key columns */
  turnoverinvoice_details_by_pk?: turnoverinvoice_detailsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnoverinvoice_history" */
  turnoverinvoice_history?: turnoverinvoice_historyGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_history_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_history" */
  turnoverinvoice_history_aggregate?: turnoverinvoice_history_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_history_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_history" using primary key columns */
  turnoverinvoice_history_by_pk?: turnoverinvoice_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnoverinvoice_line" */
  turnoverinvoice_line?: turnoverinvoice_lineGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_line" */
  turnoverinvoice_line_aggregate?: turnoverinvoice_line_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_line" using primary key columns */
  turnoverinvoice_line_by_pk?: turnoverinvoice_lineGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnoverline_history" */
  turnoverline_history?: turnoverline_historyGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverline_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverline_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverline_history_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverline_history" */
  turnoverline_history_aggregate?: turnoverline_history_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverline_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverline_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverline_history_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverline_history" using primary key columns */
  turnoverline_history_by_pk?: turnoverline_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "scheme_rule_type" */
export interface scheme_rule_typeGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "scheme_rule_type" */
export interface scheme_rule_type_aggregateGenqlSelection {
  aggregate?: scheme_rule_type_aggregate_fieldsGenqlSelection;
  nodes?: scheme_rule_typeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "scheme_rule_type" */
export interface scheme_rule_type_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: scheme_rule_type_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: scheme_rule_type_max_fieldsGenqlSelection;
  min?: scheme_rule_type_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "scheme_rule_type". All fields are combined with a logical 'AND'. */
export interface scheme_rule_type_bool_exp {
  _and?: scheme_rule_type_bool_exp[] | null;
  _not?: scheme_rule_type_bool_exp | null;
  _or?: scheme_rule_type_bool_exp[] | null;
  comment?: String_comparison_exp | null;
  value?: String_comparison_exp | null;
}

/** Boolean expression to compare columns of type "scheme_rule_type_enum". All fields are combined with logical 'AND'. */
export interface scheme_rule_type_enum_comparison_exp {
  _eq?: scheme_rule_type_enum | null;
  _in?: scheme_rule_type_enum[] | null;
  _is_null?: Scalars['Boolean'] | null;
  _neq?: scheme_rule_type_enum | null;
  _nin?: scheme_rule_type_enum[] | null;
}

/** input type for inserting data into table "scheme_rule_type" */
export interface scheme_rule_type_insert_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface scheme_rule_type_max_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface scheme_rule_type_min_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "scheme_rule_type" */
export interface scheme_rule_type_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: scheme_rule_typeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "scheme_rule_type" */
export interface scheme_rule_type_on_conflict {
  constraint: scheme_rule_type_constraint;
  update_columns?: scheme_rule_type_update_column[];
  where?: scheme_rule_type_bool_exp | null;
}

/** Ordering options when selecting data from "scheme_rule_type". */
export interface scheme_rule_type_order_by {
  comment?: order_by | null;
  value?: order_by | null;
}

/** primary key columns input for table: scheme_rule_type */
export interface scheme_rule_type_pk_columns_input {
  value: Scalars['String'];
}

/** input type for updating data in table "scheme_rule_type" */
export interface scheme_rule_type_set_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** Streaming cursor of the table "scheme_rule_type" */
export interface scheme_rule_type_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: scheme_rule_type_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface scheme_rule_type_stream_cursor_value_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

export interface scheme_rule_type_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: scheme_rule_type_set_input | null;
  /** filter the rows which have to be updated */
  where: scheme_rule_type_bool_exp;
}

export interface subscription_rootGenqlSelection {
  /** fetch data from the table: "customer_scheme_contribution" */
  customer_scheme_contribution?: customer_scheme_contributionGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "customer_scheme_contribution" */
  customer_scheme_contribution_aggregate?: customer_scheme_contribution_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** fetch data from the table: "customer_scheme_contribution" using primary key columns */
  customer_scheme_contribution_by_pk?: customer_scheme_contributionGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "customer_scheme_contribution" */
  customer_scheme_contribution_stream?: customer_scheme_contributionGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (customer_scheme_contribution_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** An array relationship */
  invoice_line_validation_status?: invoice_line_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate?: invoice_line_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "invoice_line_validation_status" using primary key columns */
  invoice_line_validation_status_by_pk?: invoice_line_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "invoice_line_validation_status" */
  invoice_line_validation_status_stream?: invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (invoice_line_validation_status_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** An array relationship */
  invoice_validation_status?: invoice_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_validation_status_aggregate?: invoice_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "invoice_validation_status" using primary key columns */
  invoice_validation_status_by_pk?: invoice_validation_statusGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "invoice_validation_status" */
  invoice_validation_status_stream?: invoice_validation_statusGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (invoice_validation_status_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "scheme_rule_type" */
  scheme_rule_type?: scheme_rule_typeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: scheme_rule_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: scheme_rule_type_order_by[] | null;
      /** filter the rows returned */
      where?: scheme_rule_type_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "scheme_rule_type" */
  scheme_rule_type_aggregate?: scheme_rule_type_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: scheme_rule_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: scheme_rule_type_order_by[] | null;
      /** filter the rows returned */
      where?: scheme_rule_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "scheme_rule_type" using primary key columns */
  scheme_rule_type_by_pk?: scheme_rule_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table in a streaming manner: "scheme_rule_type" */
  scheme_rule_type_stream?: scheme_rule_typeGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (scheme_rule_type_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: scheme_rule_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_customer" */
  turnover_customer?: turnover_customerGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_customer_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_customer_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_customer_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_customer" */
  turnover_customer_aggregate?: turnover_customer_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_customer_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_customer_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_customer_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_customer" using primary key columns */
  turnover_customer_by_pk?: turnover_customerGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_customer" */
  turnover_customer_stream?: turnover_customerGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_customer_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_customer_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?:
        | turnover_invoice_line_validation_status_select_column[]
        | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_aggregate?: turnover_invoice_line_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?:
        | turnover_invoice_line_validation_status_select_column[]
        | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_line_validation_status" using primary key columns */
  turnover_invoice_line_validation_status_by_pk?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_invoice_line_validation_status" */
  turnover_invoice_line_validation_status_stream?: turnover_invoice_line_validation_statusGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_invoice_line_validation_status_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_invoice_line_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status?: turnover_invoice_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_aggregate?: turnover_invoice_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_invoice_validation_status" using primary key columns */
  turnover_invoice_validation_status_by_pk?: turnover_invoice_validation_statusGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_invoice_validation_status" */
  turnover_invoice_validation_status_stream?: turnover_invoice_validation_statusGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_invoice_validation_status_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_invoice_validation_status_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme" */
  turnover_scheme?: turnover_schemeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_bool_exp | null;
    };
  };
  /** An array relationship */
  turnover_scheme_actions?: turnover_scheme_actionsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate?: turnover_scheme_actions_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_actions" using primary key columns */
  turnover_scheme_actions_by_pk?: turnover_scheme_actionsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_scheme_actions" */
  turnover_scheme_actions_stream?: turnover_scheme_actionsGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_scheme_actions_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_scheme" */
  turnover_scheme_aggregate?: turnover_scheme_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme" using primary key columns */
  turnover_scheme_by_pk?: turnover_schemeGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs?: turnover_scheme_slabsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_slabs_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_slabs_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_slabs_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_scheme_slabs" */
  turnover_scheme_slabs_aggregate?: turnover_scheme_slabs_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_slabs_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_slabs_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_slabs_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_slabs" using primary key columns */
  turnover_scheme_slabs_by_pk?: turnover_scheme_slabsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_scheme_slabs" */
  turnover_scheme_slabs_stream?: turnover_scheme_slabsGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_scheme_slabs_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_scheme_slabs_bool_exp | null;
    };
  };
  /** fetch data from the table in a streaming manner: "turnover_scheme" */
  turnover_scheme_stream?: turnover_schemeGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_scheme_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_scheme_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_type" */
  turnover_scheme_type?: turnover_scheme_typeGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_type_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_type_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnover_scheme_type" */
  turnover_scheme_type_aggregate?: turnover_scheme_type_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_type_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_type_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnover_scheme_type" using primary key columns */
  turnover_scheme_type_by_pk?: turnover_scheme_typeGenqlSelection & {
    __args: { value: Scalars['String'] };
  };
  /** fetch data from the table in a streaming manner: "turnover_scheme_type" */
  turnover_scheme_type_stream?: turnover_scheme_typeGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnover_scheme_type_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnover_scheme_type_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice" */
  turnoverinvoice?: turnoverinvoiceGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice" */
  turnoverinvoice_aggregate?: turnoverinvoice_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice" using primary key columns */
  turnoverinvoice_by_pk?: turnoverinvoiceGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table: "turnoverinvoice_details" */
  turnoverinvoice_details?: turnoverinvoice_detailsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_details_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_details_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_details_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_details" */
  turnoverinvoice_details_aggregate?: turnoverinvoice_details_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_details_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_details_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_details_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_details" using primary key columns */
  turnoverinvoice_details_by_pk?: turnoverinvoice_detailsGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnoverinvoice_details" */
  turnoverinvoice_details_stream?: turnoverinvoice_detailsGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnoverinvoice_details_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnoverinvoice_details_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_history" */
  turnoverinvoice_history?: turnoverinvoice_historyGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_history_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_history" */
  turnoverinvoice_history_aggregate?: turnoverinvoice_history_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_history_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_history" using primary key columns */
  turnoverinvoice_history_by_pk?: turnoverinvoice_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnoverinvoice_history" */
  turnoverinvoice_history_stream?: turnoverinvoice_historyGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnoverinvoice_history_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnoverinvoice_history_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_line" */
  turnoverinvoice_line?: turnoverinvoice_lineGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverinvoice_line" */
  turnoverinvoice_line_aggregate?: turnoverinvoice_line_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverinvoice_line" using primary key columns */
  turnoverinvoice_line_by_pk?: turnoverinvoice_lineGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnoverinvoice_line" */
  turnoverinvoice_line_stream?: turnoverinvoice_lineGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnoverinvoice_line_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** fetch data from the table in a streaming manner: "turnoverinvoice" */
  turnoverinvoice_stream?: turnoverinvoiceGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnoverinvoice_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnoverinvoice_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverline_history" */
  turnoverline_history?: turnoverline_historyGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverline_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverline_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverline_history_bool_exp | null;
    };
  };
  /** fetch aggregated fields from the table: "turnoverline_history" */
  turnoverline_history_aggregate?: turnoverline_history_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverline_history_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverline_history_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverline_history_bool_exp | null;
    };
  };
  /** fetch data from the table: "turnoverline_history" using primary key columns */
  turnoverline_history_by_pk?: turnoverline_historyGenqlSelection & {
    __args: { id: Scalars['uuid'] };
  };
  /** fetch data from the table in a streaming manner: "turnoverline_history" */
  turnoverline_history_stream?: turnoverline_historyGenqlSelection & {
    __args: {
      /** maximum number of rows returned in a single batch */
      batch_size: Scalars['Int'];
      /** cursor to stream the results returned by the query */
      cursor: (turnoverline_history_stream_cursor_input | null)[];
      /** filter the rows returned */
      where?: turnoverline_history_bool_exp | null;
    };
  };
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to compare columns of type "timestamp". All fields are combined with logical 'AND'. */
export interface timestamp_comparison_exp {
  _eq?: Scalars['timestamp'] | null;
  _gt?: Scalars['timestamp'] | null;
  _gte?: Scalars['timestamp'] | null;
  _in?: Scalars['timestamp'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['timestamp'] | null;
  _lte?: Scalars['timestamp'] | null;
  _neq?: Scalars['timestamp'] | null;
  _nin?: Scalars['timestamp'][] | null;
}

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export interface timestamptz_comparison_exp {
  _eq?: Scalars['timestamptz'] | null;
  _gt?: Scalars['timestamptz'] | null;
  _gte?: Scalars['timestamptz'] | null;
  _in?: Scalars['timestamptz'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['timestamptz'] | null;
  _lte?: Scalars['timestamptz'] | null;
  _neq?: Scalars['timestamptz'] | null;
  _nin?: Scalars['timestamptz'][] | null;
}

/** columns and relationships of "turnover_customer" */
export interface turnover_customerGenqlSelection {
  company_name?: boolean | number;
  contribution_amount?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_customer" */
export interface turnover_customer_aggregateGenqlSelection {
  aggregate?: turnover_customer_aggregate_fieldsGenqlSelection;
  nodes?: turnover_customerGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_customer" */
export interface turnover_customer_aggregate_fieldsGenqlSelection {
  avg?: turnover_customer_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnover_customer_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_customer_max_fieldsGenqlSelection;
  min?: turnover_customer_min_fieldsGenqlSelection;
  stddev?: turnover_customer_stddev_fieldsGenqlSelection;
  stddev_pop?: turnover_customer_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnover_customer_stddev_samp_fieldsGenqlSelection;
  sum?: turnover_customer_sum_fieldsGenqlSelection;
  var_pop?: turnover_customer_var_pop_fieldsGenqlSelection;
  var_samp?: turnover_customer_var_samp_fieldsGenqlSelection;
  variance?: turnover_customer_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate avg on columns */
export interface turnover_customer_avg_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_customer". All fields are combined with a logical 'AND'. */
export interface turnover_customer_bool_exp {
  _and?: turnover_customer_bool_exp[] | null;
  _not?: turnover_customer_bool_exp | null;
  _or?: turnover_customer_bool_exp[] | null;
  company_name?: String_comparison_exp | null;
  contribution_amount?: numeric_comparison_exp | null;
  customer_id?: String_comparison_exp | null;
  customer_name?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  mapped_amount?: Int_comparison_exp | null;
  scheme_count?: Int_comparison_exp | null;
  scheme_sku_count?: Int_comparison_exp | null;
  total_invoice?: Int_comparison_exp | null;
  total_invoice_amount?: Int_comparison_exp | null;
  workspaceId?: String_comparison_exp | null;
}

/** input type for incrementing numeric columns in table "turnover_customer" */
export interface turnover_customer_inc_input {
  contribution_amount?: Scalars['numeric'] | null;
  mapped_amount?: Scalars['Int'] | null;
  scheme_count?: Scalars['Int'] | null;
  scheme_sku_count?: Scalars['Int'] | null;
  total_invoice?: Scalars['Int'] | null;
  total_invoice_amount?: Scalars['Int'] | null;
}

/** input type for inserting data into table "turnover_customer" */
export interface turnover_customer_insert_input {
  company_name?: Scalars['String'] | null;
  contribution_amount?: Scalars['numeric'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  mapped_amount?: Scalars['Int'] | null;
  scheme_count?: Scalars['Int'] | null;
  scheme_sku_count?: Scalars['Int'] | null;
  total_invoice?: Scalars['Int'] | null;
  total_invoice_amount?: Scalars['Int'] | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnover_customer_max_fieldsGenqlSelection {
  company_name?: boolean | number;
  contribution_amount?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_customer_min_fieldsGenqlSelection {
  company_name?: boolean | number;
  contribution_amount?: boolean | number;
  customer_id?: boolean | number;
  customer_name?: boolean | number;
  id?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_customer" */
export interface turnover_customer_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_customerGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnover_customer" */
export interface turnover_customer_on_conflict {
  constraint: turnover_customer_constraint;
  update_columns?: turnover_customer_update_column[];
  where?: turnover_customer_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_customer". */
export interface turnover_customer_order_by {
  company_name?: order_by | null;
  contribution_amount?: order_by | null;
  customer_id?: order_by | null;
  customer_name?: order_by | null;
  id?: order_by | null;
  mapped_amount?: order_by | null;
  scheme_count?: order_by | null;
  scheme_sku_count?: order_by | null;
  total_invoice?: order_by | null;
  total_invoice_amount?: order_by | null;
  workspaceId?: order_by | null;
}

/** primary key columns input for table: turnover_customer */
export interface turnover_customer_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnover_customer" */
export interface turnover_customer_set_input {
  company_name?: Scalars['String'] | null;
  contribution_amount?: Scalars['numeric'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  mapped_amount?: Scalars['Int'] | null;
  scheme_count?: Scalars['Int'] | null;
  scheme_sku_count?: Scalars['Int'] | null;
  total_invoice?: Scalars['Int'] | null;
  total_invoice_amount?: Scalars['Int'] | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate stddev on columns */
export interface turnover_customer_stddev_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_pop on columns */
export interface turnover_customer_stddev_pop_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_samp on columns */
export interface turnover_customer_stddev_samp_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Streaming cursor of the table "turnover_customer" */
export interface turnover_customer_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_customer_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_customer_stream_cursor_value_input {
  company_name?: Scalars['String'] | null;
  contribution_amount?: Scalars['numeric'] | null;
  customer_id?: Scalars['String'] | null;
  customer_name?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  mapped_amount?: Scalars['Int'] | null;
  scheme_count?: Scalars['Int'] | null;
  scheme_sku_count?: Scalars['Int'] | null;
  total_invoice?: Scalars['Int'] | null;
  total_invoice_amount?: Scalars['Int'] | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate sum on columns */
export interface turnover_customer_sum_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface turnover_customer_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnover_customer_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_customer_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_customer_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnover_customer_var_pop_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate var_samp on columns */
export interface turnover_customer_var_samp_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate variance on columns */
export interface turnover_customer_variance_fieldsGenqlSelection {
  contribution_amount?: boolean | number;
  mapped_amount?: boolean | number;
  scheme_count?: boolean | number;
  scheme_sku_count?: boolean | number;
  total_invoice?: boolean | number;
  total_invoice_amount?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_statusGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_aggregateGenqlSelection {
  aggregate?: turnover_invoice_line_validation_status_aggregate_fieldsGenqlSelection;
  nodes?: turnover_invoice_line_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?:
            | turnover_invoice_line_validation_status_select_column[]
            | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_invoice_line_validation_status_max_fieldsGenqlSelection;
  min?: turnover_invoice_line_validation_status_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_invoice_line_validation_status". All fields are combined with a logical 'AND'. */
export interface turnover_invoice_line_validation_status_bool_exp {
  _and?: turnover_invoice_line_validation_status_bool_exp[] | null;
  _not?: turnover_invoice_line_validation_status_bool_exp | null;
  _or?: turnover_invoice_line_validation_status_bool_exp[] | null;
  comment?: String_comparison_exp | null;
  value?: String_comparison_exp | null;
}

/** Boolean expression to compare columns of type "turnover_invoice_line_validation_status_enum". All fields are combined with logical 'AND'. */
export interface turnover_invoice_line_validation_status_enum_comparison_exp {
  _eq?: turnover_invoice_line_validation_status_enum | null;
  _in?: turnover_invoice_line_validation_status_enum[] | null;
  _is_null?: Scalars['Boolean'] | null;
  _neq?: turnover_invoice_line_validation_status_enum | null;
  _nin?: turnover_invoice_line_validation_status_enum[] | null;
}

/** input type for inserting data into table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_insert_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnover_invoice_line_validation_status_max_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_invoice_line_validation_status_min_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_invoice_line_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** input type for inserting object relation for remote table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_obj_rel_insert_input {
  data: turnover_invoice_line_validation_status_insert_input;
  /** upsert condition */
  on_conflict?: turnover_invoice_line_validation_status_on_conflict | null;
}

/** on_conflict condition type for table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_on_conflict {
  constraint: turnover_invoice_line_validation_status_constraint;
  update_columns?: turnover_invoice_line_validation_status_update_column[];
  where?: turnover_invoice_line_validation_status_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_invoice_line_validation_status". */
export interface turnover_invoice_line_validation_status_order_by {
  comment?: order_by | null;
  value?: order_by | null;
}

/** primary key columns input for table: turnover_invoice_line_validation_status */
export interface turnover_invoice_line_validation_status_pk_columns_input {
  value: Scalars['String'];
}

/** input type for updating data in table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_set_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** Streaming cursor of the table "turnover_invoice_line_validation_status" */
export interface turnover_invoice_line_validation_status_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_invoice_line_validation_status_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_invoice_line_validation_status_stream_cursor_value_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

export interface turnover_invoice_line_validation_status_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_invoice_line_validation_status_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_invoice_line_validation_status_bool_exp;
}

/** columns and relationships of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_statusGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_aggregateGenqlSelection {
  aggregate?: turnover_invoice_validation_status_aggregate_fieldsGenqlSelection;
  nodes?: turnover_invoice_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: turnover_invoice_validation_status_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_invoice_validation_status_max_fieldsGenqlSelection;
  min?: turnover_invoice_validation_status_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_invoice_validation_status". All fields are combined with a logical 'AND'. */
export interface turnover_invoice_validation_status_bool_exp {
  _and?: turnover_invoice_validation_status_bool_exp[] | null;
  _not?: turnover_invoice_validation_status_bool_exp | null;
  _or?: turnover_invoice_validation_status_bool_exp[] | null;
  comment?: String_comparison_exp | null;
  value?: String_comparison_exp | null;
}

/** Boolean expression to compare columns of type "turnover_invoice_validation_status_enum". All fields are combined with logical 'AND'. */
export interface turnover_invoice_validation_status_enum_comparison_exp {
  _eq?: turnover_invoice_validation_status_enum | null;
  _in?: turnover_invoice_validation_status_enum[] | null;
  _is_null?: Scalars['Boolean'] | null;
  _neq?: turnover_invoice_validation_status_enum | null;
  _nin?: turnover_invoice_validation_status_enum[] | null;
}

/** input type for inserting data into table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_insert_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnover_invoice_validation_status_max_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_invoice_validation_status_min_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_invoice_validation_statusGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** input type for inserting object relation for remote table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_obj_rel_insert_input {
  data: turnover_invoice_validation_status_insert_input;
  /** upsert condition */
  on_conflict?: turnover_invoice_validation_status_on_conflict | null;
}

/** on_conflict condition type for table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_on_conflict {
  constraint: turnover_invoice_validation_status_constraint;
  update_columns?: turnover_invoice_validation_status_update_column[];
  where?: turnover_invoice_validation_status_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_invoice_validation_status". */
export interface turnover_invoice_validation_status_order_by {
  comment?: order_by | null;
  value?: order_by | null;
}

/** primary key columns input for table: turnover_invoice_validation_status */
export interface turnover_invoice_validation_status_pk_columns_input {
  value: Scalars['String'];
}

/** input type for updating data in table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_set_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** Streaming cursor of the table "turnover_invoice_validation_status" */
export interface turnover_invoice_validation_status_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_invoice_validation_status_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_invoice_validation_status_stream_cursor_value_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

export interface turnover_invoice_validation_status_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_invoice_validation_status_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_invoice_validation_status_bool_exp;
}

/** columns and relationships of "turnover_scheme" */
export interface turnover_schemeGenqlSelection {
  code?: boolean | number;
  created_at?: boolean | number;
  /** An array relationship */
  customer_scheme_contributions?: customer_scheme_contributionGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  customer_scheme_contributions_aggregate?: customer_scheme_contribution_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: customer_scheme_contribution_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: customer_scheme_contribution_order_by[] | null;
      /** filter the rows returned */
      where?: customer_scheme_contribution_bool_exp | null;
    };
  };
  description?: boolean | number;
  end_date?: boolean | number;
  fileName?: boolean | number;
  id?: boolean | number;
  is_disabled?: boolean | number;
  name?: boolean | number;
  scheme_rule?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  sort_order?: boolean | number;
  start_date?: boolean | number;
  /** An array relationship */
  turnover_scheme_actions?: turnover_scheme_actionsGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  turnover_scheme_actions_aggregate?: turnover_scheme_actions_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnover_scheme_actions_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnover_scheme_actions_order_by[] | null;
      /** filter the rows returned */
      where?: turnover_scheme_actions_bool_exp | null;
    };
  };
  /** An array relationship */
  turnoverinvoice_lines?: turnoverinvoice_lineGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  type?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "turnover_scheme_actions" */
export interface turnover_scheme_actionsGenqlSelection {
  contribution?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  rule?: boolean | number;
  scheme_id?: boolean | number;
  type?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_scheme_actions" */
export interface turnover_scheme_actions_aggregateGenqlSelection {
  aggregate?: turnover_scheme_actions_aggregate_fieldsGenqlSelection;
  nodes?: turnover_scheme_actionsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface turnover_scheme_actions_aggregate_bool_exp {
  count?: turnover_scheme_actions_aggregate_bool_exp_count | null;
}

export interface turnover_scheme_actions_aggregate_bool_exp_count {
  arguments?: turnover_scheme_actions_select_column[] | null;
  distinct?: Scalars['Boolean'] | null;
  filter?: turnover_scheme_actions_bool_exp | null;
  predicate: Int_comparison_exp;
}

/** aggregate fields of "turnover_scheme_actions" */
export interface turnover_scheme_actions_aggregate_fieldsGenqlSelection {
  avg?: turnover_scheme_actions_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnover_scheme_actions_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_scheme_actions_max_fieldsGenqlSelection;
  min?: turnover_scheme_actions_min_fieldsGenqlSelection;
  stddev?: turnover_scheme_actions_stddev_fieldsGenqlSelection;
  stddev_pop?: turnover_scheme_actions_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnover_scheme_actions_stddev_samp_fieldsGenqlSelection;
  sum?: turnover_scheme_actions_sum_fieldsGenqlSelection;
  var_pop?: turnover_scheme_actions_var_pop_fieldsGenqlSelection;
  var_samp?: turnover_scheme_actions_var_samp_fieldsGenqlSelection;
  variance?: turnover_scheme_actions_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by aggregate values of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_aggregate_order_by {
  avg?: turnover_scheme_actions_avg_order_by | null;
  count?: order_by | null;
  max?: turnover_scheme_actions_max_order_by | null;
  min?: turnover_scheme_actions_min_order_by | null;
  stddev?: turnover_scheme_actions_stddev_order_by | null;
  stddev_pop?: turnover_scheme_actions_stddev_pop_order_by | null;
  stddev_samp?: turnover_scheme_actions_stddev_samp_order_by | null;
  sum?: turnover_scheme_actions_sum_order_by | null;
  var_pop?: turnover_scheme_actions_var_pop_order_by | null;
  var_samp?: turnover_scheme_actions_var_samp_order_by | null;
  variance?: turnover_scheme_actions_variance_order_by | null;
}

/** input type for inserting array relation for remote table "turnover_scheme_actions" */
export interface turnover_scheme_actions_arr_rel_insert_input {
  data: turnover_scheme_actions_insert_input[];
  /** upsert condition */
  on_conflict?: turnover_scheme_actions_on_conflict | null;
}

/** aggregate avg on columns */
export interface turnover_scheme_actions_avg_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by avg() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_avg_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** Boolean expression to filter rows from the table "turnover_scheme_actions". All fields are combined with a logical 'AND'. */
export interface turnover_scheme_actions_bool_exp {
  _and?: turnover_scheme_actions_bool_exp[] | null;
  _not?: turnover_scheme_actions_bool_exp | null;
  _or?: turnover_scheme_actions_bool_exp[] | null;
  contribution?: numeric_comparison_exp | null;
  created_at?: timestamptz_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  points?: Int_comparison_exp | null;
  quantity?: Int_comparison_exp | null;
  quantity_multiplier?: numeric_comparison_exp | null;
  rule?: scheme_rule_type_enum_comparison_exp | null;
  scheme_id?: uuid_comparison_exp | null;
  type?: String_comparison_exp | null;
  updated_at?: timestamptz_comparison_exp | null;
  workspace_id?: uuid_comparison_exp | null;
}

/** input type for incrementing numeric columns in table "turnover_scheme_actions" */
export interface turnover_scheme_actions_inc_input {
  contribution?: Scalars['numeric'] | null;
  points?: Scalars['Int'] | null;
  quantity?: Scalars['Int'] | null;
  quantity_multiplier?: Scalars['numeric'] | null;
}

/** input type for inserting data into table "turnover_scheme_actions" */
export interface turnover_scheme_actions_insert_input {
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  points?: Scalars['Int'] | null;
  quantity?: Scalars['Int'] | null;
  quantity_multiplier?: Scalars['numeric'] | null;
  rule?: scheme_rule_type_enum | null;
  scheme_id?: Scalars['uuid'] | null;
  type?: Scalars['String'] | null;
  updated_at?: Scalars['timestamptz'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** aggregate max on columns */
export interface turnover_scheme_actions_max_fieldsGenqlSelection {
  contribution?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  scheme_id?: boolean | number;
  type?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by max() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_max_order_by {
  contribution?: order_by | null;
  created_at?: order_by | null;
  id?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
  scheme_id?: order_by | null;
  type?: order_by | null;
  updated_at?: order_by | null;
  workspace_id?: order_by | null;
}

/** aggregate min on columns */
export interface turnover_scheme_actions_min_fieldsGenqlSelection {
  contribution?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  scheme_id?: boolean | number;
  type?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by min() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_min_order_by {
  contribution?: order_by | null;
  created_at?: order_by | null;
  id?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
  scheme_id?: order_by | null;
  type?: order_by | null;
  updated_at?: order_by | null;
  workspace_id?: order_by | null;
}

/** response of any mutation on the table "turnover_scheme_actions" */
export interface turnover_scheme_actions_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_scheme_actionsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnover_scheme_actions" */
export interface turnover_scheme_actions_on_conflict {
  constraint: turnover_scheme_actions_constraint;
  update_columns?: turnover_scheme_actions_update_column[];
  where?: turnover_scheme_actions_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_scheme_actions". */
export interface turnover_scheme_actions_order_by {
  contribution?: order_by | null;
  created_at?: order_by | null;
  id?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
  rule?: order_by | null;
  scheme_id?: order_by | null;
  type?: order_by | null;
  updated_at?: order_by | null;
  workspace_id?: order_by | null;
}

/** primary key columns input for table: turnover_scheme_actions */
export interface turnover_scheme_actions_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnover_scheme_actions" */
export interface turnover_scheme_actions_set_input {
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  points?: Scalars['Int'] | null;
  quantity?: Scalars['Int'] | null;
  quantity_multiplier?: Scalars['numeric'] | null;
  rule?: scheme_rule_type_enum | null;
  scheme_id?: Scalars['uuid'] | null;
  type?: Scalars['String'] | null;
  updated_at?: Scalars['timestamptz'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** aggregate stddev on columns */
export interface turnover_scheme_actions_stddev_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_stddev_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_actions_stddev_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_pop() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_stddev_pop_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_actions_stddev_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_samp() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_stddev_samp_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** Streaming cursor of the table "turnover_scheme_actions" */
export interface turnover_scheme_actions_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_scheme_actions_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_scheme_actions_stream_cursor_value_input {
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  points?: Scalars['Int'] | null;
  quantity?: Scalars['Int'] | null;
  quantity_multiplier?: Scalars['numeric'] | null;
  rule?: scheme_rule_type_enum | null;
  scheme_id?: Scalars['uuid'] | null;
  type?: Scalars['String'] | null;
  updated_at?: Scalars['timestamptz'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** aggregate sum on columns */
export interface turnover_scheme_actions_sum_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by sum() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_sum_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

export interface turnover_scheme_actions_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnover_scheme_actions_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_scheme_actions_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_scheme_actions_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnover_scheme_actions_var_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_pop() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_var_pop_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** aggregate var_samp on columns */
export interface turnover_scheme_actions_var_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_samp() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_var_samp_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** aggregate variance on columns */
export interface turnover_scheme_actions_variance_fieldsGenqlSelection {
  contribution?: boolean | number;
  points?: boolean | number;
  quantity?: boolean | number;
  quantity_multiplier?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by variance() on columns of table "turnover_scheme_actions" */
export interface turnover_scheme_actions_variance_order_by {
  contribution?: order_by | null;
  points?: order_by | null;
  quantity?: order_by | null;
  quantity_multiplier?: order_by | null;
}

/** aggregated selection of "turnover_scheme" */
export interface turnover_scheme_aggregateGenqlSelection {
  aggregate?: turnover_scheme_aggregate_fieldsGenqlSelection;
  nodes?: turnover_schemeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_scheme" */
export interface turnover_scheme_aggregate_fieldsGenqlSelection {
  avg?: turnover_scheme_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnover_scheme_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_scheme_max_fieldsGenqlSelection;
  min?: turnover_scheme_min_fieldsGenqlSelection;
  stddev?: turnover_scheme_stddev_fieldsGenqlSelection;
  stddev_pop?: turnover_scheme_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnover_scheme_stddev_samp_fieldsGenqlSelection;
  sum?: turnover_scheme_sum_fieldsGenqlSelection;
  var_pop?: turnover_scheme_var_pop_fieldsGenqlSelection;
  var_samp?: turnover_scheme_var_samp_fieldsGenqlSelection;
  variance?: turnover_scheme_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** append existing jsonb value of filtered columns with new jsonb value */
export interface turnover_scheme_append_input {
  scheme_rule?: Scalars['jsonb'] | null;
}

/** aggregate avg on columns */
export interface turnover_scheme_avg_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_scheme". All fields are combined with a logical 'AND'. */
export interface turnover_scheme_bool_exp {
  _and?: turnover_scheme_bool_exp[] | null;
  _not?: turnover_scheme_bool_exp | null;
  _or?: turnover_scheme_bool_exp[] | null;
  code?: String_comparison_exp | null;
  created_at?: timestamp_comparison_exp | null;
  customer_scheme_contributions?: customer_scheme_contribution_bool_exp | null;
  customer_scheme_contributions_aggregate?: customer_scheme_contribution_aggregate_bool_exp | null;
  description?: String_comparison_exp | null;
  end_date?: date_comparison_exp | null;
  fileName?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  is_disabled?: Boolean_comparison_exp | null;
  name?: String_comparison_exp | null;
  scheme_rule?: jsonb_comparison_exp | null;
  sort_order?: Int_comparison_exp | null;
  start_date?: date_comparison_exp | null;
  turnover_scheme_actions?: turnover_scheme_actions_bool_exp | null;
  turnover_scheme_actions_aggregate?: turnover_scheme_actions_aggregate_bool_exp | null;
  turnoverinvoice_lines?: turnoverinvoice_line_bool_exp | null;
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregate_bool_exp | null;
  type?: turnover_scheme_type_enum_comparison_exp | null;
  updated_at?: timestamp_comparison_exp | null;
  workspace_id?: uuid_comparison_exp | null;
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export interface turnover_scheme_delete_at_path_input {
  scheme_rule?: Scalars['String'][] | null;
}

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export interface turnover_scheme_delete_elem_input {
  scheme_rule?: Scalars['Int'] | null;
}

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export interface turnover_scheme_delete_key_input {
  scheme_rule?: Scalars['String'] | null;
}

/** input type for incrementing numeric columns in table "turnover_scheme" */
export interface turnover_scheme_inc_input {
  sort_order?: Scalars['Int'] | null;
}

/** input type for inserting data into table "turnover_scheme" */
export interface turnover_scheme_insert_input {
  code?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  customer_scheme_contributions?: customer_scheme_contribution_arr_rel_insert_input | null;
  description?: Scalars['String'] | null;
  end_date?: Scalars['date'] | null;
  fileName?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  is_disabled?: Scalars['Boolean'] | null;
  name?: Scalars['String'] | null;
  scheme_rule?: Scalars['jsonb'] | null;
  sort_order?: Scalars['Int'] | null;
  start_date?: Scalars['date'] | null;
  turnover_scheme_actions?: turnover_scheme_actions_arr_rel_insert_input | null;
  turnoverinvoice_lines?: turnoverinvoice_line_arr_rel_insert_input | null;
  type?: turnover_scheme_type_enum | null;
  updated_at?: Scalars['timestamp'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** aggregate max on columns */
export interface turnover_scheme_max_fieldsGenqlSelection {
  code?: boolean | number;
  created_at?: boolean | number;
  description?: boolean | number;
  end_date?: boolean | number;
  fileName?: boolean | number;
  id?: boolean | number;
  name?: boolean | number;
  sort_order?: boolean | number;
  start_date?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_scheme_min_fieldsGenqlSelection {
  code?: boolean | number;
  created_at?: boolean | number;
  description?: boolean | number;
  end_date?: boolean | number;
  fileName?: boolean | number;
  id?: boolean | number;
  name?: boolean | number;
  sort_order?: boolean | number;
  start_date?: boolean | number;
  updated_at?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_scheme" */
export interface turnover_scheme_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_schemeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** input type for inserting object relation for remote table "turnover_scheme" */
export interface turnover_scheme_obj_rel_insert_input {
  data: turnover_scheme_insert_input;
  /** upsert condition */
  on_conflict?: turnover_scheme_on_conflict | null;
}

/** on_conflict condition type for table "turnover_scheme" */
export interface turnover_scheme_on_conflict {
  constraint: turnover_scheme_constraint;
  update_columns?: turnover_scheme_update_column[];
  where?: turnover_scheme_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_scheme". */
export interface turnover_scheme_order_by {
  code?: order_by | null;
  created_at?: order_by | null;
  customer_scheme_contributions_aggregate?: customer_scheme_contribution_aggregate_order_by | null;
  description?: order_by | null;
  end_date?: order_by | null;
  fileName?: order_by | null;
  id?: order_by | null;
  is_disabled?: order_by | null;
  name?: order_by | null;
  scheme_rule?: order_by | null;
  sort_order?: order_by | null;
  start_date?: order_by | null;
  turnover_scheme_actions_aggregate?: turnover_scheme_actions_aggregate_order_by | null;
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregate_order_by | null;
  type?: order_by | null;
  updated_at?: order_by | null;
  workspace_id?: order_by | null;
}

/** primary key columns input for table: turnover_scheme */
export interface turnover_scheme_pk_columns_input {
  id: Scalars['uuid'];
}

/** prepend existing jsonb value of filtered columns with new jsonb value */
export interface turnover_scheme_prepend_input {
  scheme_rule?: Scalars['jsonb'] | null;
}

/** input type for updating data in table "turnover_scheme" */
export interface turnover_scheme_set_input {
  code?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  description?: Scalars['String'] | null;
  end_date?: Scalars['date'] | null;
  fileName?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  is_disabled?: Scalars['Boolean'] | null;
  name?: Scalars['String'] | null;
  scheme_rule?: Scalars['jsonb'] | null;
  sort_order?: Scalars['Int'] | null;
  start_date?: Scalars['date'] | null;
  type?: turnover_scheme_type_enum | null;
  updated_at?: Scalars['timestamp'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** columns and relationships of "turnover_scheme_slabs" */
export interface turnover_scheme_slabsGenqlSelection {
  contribution?: boolean | number;
  emoji?: boolean | number;
  id?: boolean | number;
  rewards?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_aggregateGenqlSelection {
  aggregate?: turnover_scheme_slabs_aggregate_fieldsGenqlSelection;
  nodes?: turnover_scheme_slabsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_aggregate_fieldsGenqlSelection {
  avg?: turnover_scheme_slabs_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnover_scheme_slabs_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_scheme_slabs_max_fieldsGenqlSelection;
  min?: turnover_scheme_slabs_min_fieldsGenqlSelection;
  stddev?: turnover_scheme_slabs_stddev_fieldsGenqlSelection;
  stddev_pop?: turnover_scheme_slabs_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnover_scheme_slabs_stddev_samp_fieldsGenqlSelection;
  sum?: turnover_scheme_slabs_sum_fieldsGenqlSelection;
  var_pop?: turnover_scheme_slabs_var_pop_fieldsGenqlSelection;
  var_samp?: turnover_scheme_slabs_var_samp_fieldsGenqlSelection;
  variance?: turnover_scheme_slabs_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate avg on columns */
export interface turnover_scheme_slabs_avg_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_scheme_slabs". All fields are combined with a logical 'AND'. */
export interface turnover_scheme_slabs_bool_exp {
  _and?: turnover_scheme_slabs_bool_exp[] | null;
  _not?: turnover_scheme_slabs_bool_exp | null;
  _or?: turnover_scheme_slabs_bool_exp[] | null;
  contribution?: numeric_comparison_exp | null;
  emoji?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  rewards?: String_comparison_exp | null;
  workspace_id?: String_comparison_exp | null;
}

/** input type for incrementing numeric columns in table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_inc_input {
  contribution?: Scalars['numeric'] | null;
}

/** input type for inserting data into table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_insert_input {
  contribution?: Scalars['numeric'] | null;
  emoji?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  rewards?: Scalars['String'] | null;
  workspace_id?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnover_scheme_slabs_max_fieldsGenqlSelection {
  contribution?: boolean | number;
  emoji?: boolean | number;
  id?: boolean | number;
  rewards?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_scheme_slabs_min_fieldsGenqlSelection {
  contribution?: boolean | number;
  emoji?: boolean | number;
  id?: boolean | number;
  rewards?: boolean | number;
  workspace_id?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_scheme_slabsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_on_conflict {
  constraint: turnover_scheme_slabs_constraint;
  update_columns?: turnover_scheme_slabs_update_column[];
  where?: turnover_scheme_slabs_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_scheme_slabs". */
export interface turnover_scheme_slabs_order_by {
  contribution?: order_by | null;
  emoji?: order_by | null;
  id?: order_by | null;
  rewards?: order_by | null;
  workspace_id?: order_by | null;
}

/** primary key columns input for table: turnover_scheme_slabs */
export interface turnover_scheme_slabs_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_set_input {
  contribution?: Scalars['numeric'] | null;
  emoji?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  rewards?: Scalars['String'] | null;
  workspace_id?: Scalars['String'] | null;
}

/** aggregate stddev on columns */
export interface turnover_scheme_slabs_stddev_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_slabs_stddev_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_slabs_stddev_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Streaming cursor of the table "turnover_scheme_slabs" */
export interface turnover_scheme_slabs_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_scheme_slabs_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_scheme_slabs_stream_cursor_value_input {
  contribution?: Scalars['numeric'] | null;
  emoji?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  rewards?: Scalars['String'] | null;
  workspace_id?: Scalars['String'] | null;
}

/** aggregate sum on columns */
export interface turnover_scheme_slabs_sum_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface turnover_scheme_slabs_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnover_scheme_slabs_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_scheme_slabs_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_scheme_slabs_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnover_scheme_slabs_var_pop_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate var_samp on columns */
export interface turnover_scheme_slabs_var_samp_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate variance on columns */
export interface turnover_scheme_slabs_variance_fieldsGenqlSelection {
  contribution?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev on columns */
export interface turnover_scheme_stddev_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_pop on columns */
export interface turnover_scheme_stddev_pop_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_samp on columns */
export interface turnover_scheme_stddev_samp_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Streaming cursor of the table "turnover_scheme" */
export interface turnover_scheme_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_scheme_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_scheme_stream_cursor_value_input {
  code?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  description?: Scalars['String'] | null;
  end_date?: Scalars['date'] | null;
  fileName?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  is_disabled?: Scalars['Boolean'] | null;
  name?: Scalars['String'] | null;
  scheme_rule?: Scalars['jsonb'] | null;
  sort_order?: Scalars['Int'] | null;
  start_date?: Scalars['date'] | null;
  type?: turnover_scheme_type_enum | null;
  updated_at?: Scalars['timestamp'] | null;
  workspace_id?: Scalars['uuid'] | null;
}

/** aggregate sum on columns */
export interface turnover_scheme_sum_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "turnover_scheme_type" */
export interface turnover_scheme_typeGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnover_scheme_type" */
export interface turnover_scheme_type_aggregateGenqlSelection {
  aggregate?: turnover_scheme_type_aggregate_fieldsGenqlSelection;
  nodes?: turnover_scheme_typeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnover_scheme_type" */
export interface turnover_scheme_type_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: turnover_scheme_type_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnover_scheme_type_max_fieldsGenqlSelection;
  min?: turnover_scheme_type_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnover_scheme_type". All fields are combined with a logical 'AND'. */
export interface turnover_scheme_type_bool_exp {
  _and?: turnover_scheme_type_bool_exp[] | null;
  _not?: turnover_scheme_type_bool_exp | null;
  _or?: turnover_scheme_type_bool_exp[] | null;
  comment?: String_comparison_exp | null;
  value?: String_comparison_exp | null;
}

/** Boolean expression to compare columns of type "turnover_scheme_type_enum". All fields are combined with logical 'AND'. */
export interface turnover_scheme_type_enum_comparison_exp {
  _eq?: turnover_scheme_type_enum | null;
  _in?: turnover_scheme_type_enum[] | null;
  _is_null?: Scalars['Boolean'] | null;
  _neq?: turnover_scheme_type_enum | null;
  _nin?: turnover_scheme_type_enum[] | null;
}

/** input type for inserting data into table "turnover_scheme_type" */
export interface turnover_scheme_type_insert_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnover_scheme_type_max_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnover_scheme_type_min_fieldsGenqlSelection {
  comment?: boolean | number;
  value?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnover_scheme_type" */
export interface turnover_scheme_type_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnover_scheme_typeGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnover_scheme_type" */
export interface turnover_scheme_type_on_conflict {
  constraint: turnover_scheme_type_constraint;
  update_columns?: turnover_scheme_type_update_column[];
  where?: turnover_scheme_type_bool_exp | null;
}

/** Ordering options when selecting data from "turnover_scheme_type". */
export interface turnover_scheme_type_order_by {
  comment?: order_by | null;
  value?: order_by | null;
}

/** primary key columns input for table: turnover_scheme_type */
export interface turnover_scheme_type_pk_columns_input {
  value: Scalars['String'];
}

/** input type for updating data in table "turnover_scheme_type" */
export interface turnover_scheme_type_set_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

/** Streaming cursor of the table "turnover_scheme_type" */
export interface turnover_scheme_type_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnover_scheme_type_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnover_scheme_type_stream_cursor_value_input {
  comment?: Scalars['String'] | null;
  value?: Scalars['String'] | null;
}

export interface turnover_scheme_type_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_scheme_type_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_scheme_type_bool_exp;
}

export interface turnover_scheme_updates {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: turnover_scheme_append_input | null;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: turnover_scheme_delete_at_path_input | null;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: turnover_scheme_delete_elem_input | null;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: turnover_scheme_delete_key_input | null;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnover_scheme_inc_input | null;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: turnover_scheme_prepend_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnover_scheme_set_input | null;
  /** filter the rows which have to be updated */
  where: turnover_scheme_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnover_scheme_var_pop_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate var_samp on columns */
export interface turnover_scheme_var_samp_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate variance on columns */
export interface turnover_scheme_variance_fieldsGenqlSelection {
  sort_order?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "turnoverinvoice" */
export interface turnoverinvoiceGenqlSelection {
  approved_rejected_by?: boolean | number;
  approved_rejected_by_name?: boolean | number;
  approved_rejected_date?: boolean | number;
  buyername?: boolean | number;
  cess?: boolean | number;
  cfa_id?: boolean | number;
  cgst?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  customerId?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  evaluate_status?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  invoice_date?: boolean | number;
  invoice_file?: boolean | number;
  invoice_number?: boolean | number;
  /** An array relationship */
  invoice_validation_status?: invoice_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_validation_status_aggregate?: invoice_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_validation_status_bool_exp | null;
    };
  };
  issues?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  lastUpdatedBy?: boolean | number;
  remark?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sellername?: boolean | number;
  sgst?: boolean | number;
  status?: boolean | number;
  submittedby?: boolean | number;
  tax_amount_in_words?: boolean | number;
  taxableValue?: boolean | number;
  total_amount_in_words?: boolean | number;
  total_quantity?: boolean | number;
  /** An object relationship */
  turnover_invoice_validation_status?: turnover_invoice_validation_statusGenqlSelection;
  /** An object relationship */
  turnoverinvoice_detail?: turnoverinvoice_detailsGenqlSelection;
  /** An array relationship */
  turnoverinvoice_lines?: turnoverinvoice_lineGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: turnoverinvoice_line_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: turnoverinvoice_line_order_by[] | null;
      /** filter the rows returned */
      where?: turnoverinvoice_line_bool_exp | null;
    };
  };
  updated_at?: boolean | number;
  validationStatus?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnoverinvoice" */
export interface turnoverinvoice_aggregateGenqlSelection {
  aggregate?: turnoverinvoice_aggregate_fieldsGenqlSelection;
  nodes?: turnoverinvoiceGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnoverinvoice" */
export interface turnoverinvoice_aggregate_fieldsGenqlSelection {
  avg?: turnoverinvoice_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnoverinvoice_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnoverinvoice_max_fieldsGenqlSelection;
  min?: turnoverinvoice_min_fieldsGenqlSelection;
  stddev?: turnoverinvoice_stddev_fieldsGenqlSelection;
  stddev_pop?: turnoverinvoice_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnoverinvoice_stddev_samp_fieldsGenqlSelection;
  sum?: turnoverinvoice_sum_fieldsGenqlSelection;
  var_pop?: turnoverinvoice_var_pop_fieldsGenqlSelection;
  var_samp?: turnoverinvoice_var_samp_fieldsGenqlSelection;
  variance?: turnoverinvoice_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate avg on columns */
export interface turnoverinvoice_avg_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnoverinvoice". All fields are combined with a logical 'AND'. */
export interface turnoverinvoice_bool_exp {
  _and?: turnoverinvoice_bool_exp[] | null;
  _not?: turnoverinvoice_bool_exp | null;
  _or?: turnoverinvoice_bool_exp[] | null;
  approved_rejected_by?: String_comparison_exp | null;
  approved_rejected_by_name?: String_comparison_exp | null;
  approved_rejected_date?: date_comparison_exp | null;
  buyername?: String_comparison_exp | null;
  cess?: Int_comparison_exp | null;
  cfa_id?: String_comparison_exp | null;
  cgst?: numeric_comparison_exp | null;
  created_at?: timestamp_comparison_exp | null;
  cumulative_discount?: numeric_comparison_exp | null;
  customerId?: String_comparison_exp | null;
  discount?: numeric_comparison_exp | null;
  discount_amount?: numeric_comparison_exp | null;
  evaluate_status?: Boolean_comparison_exp | null;
  freight_charges?: Int_comparison_exp | null;
  gst_amount?: numeric_comparison_exp | null;
  gst_percentage?: numeric_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  igst?: numeric_comparison_exp | null;
  invoice_amount?: numeric_comparison_exp | null;
  invoice_date?: date_comparison_exp | null;
  invoice_file?: String_array_comparison_exp | null;
  invoice_number?: String_comparison_exp | null;
  invoice_validation_status?: invoice_validation_status_bool_exp | null;
  invoice_validation_status_aggregate?: invoice_validation_status_aggregate_bool_exp | null;
  issues?: json_comparison_exp | null;
  lastUpdatedBy?: String_comparison_exp | null;
  remark?: String_comparison_exp | null;
  roundOff?: numeric_comparison_exp | null;
  secondary_discount?: numeric_comparison_exp | null;
  sellername?: String_comparison_exp | null;
  sgst?: numeric_comparison_exp | null;
  status?: String_comparison_exp | null;
  submittedby?: String_comparison_exp | null;
  tax_amount_in_words?: String_comparison_exp | null;
  taxableValue?: numeric_comparison_exp | null;
  total_amount_in_words?: String_comparison_exp | null;
  total_quantity?: Int_comparison_exp | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_bool_exp | null;
  turnoverinvoice_detail?: turnoverinvoice_details_bool_exp | null;
  turnoverinvoice_lines?: turnoverinvoice_line_bool_exp | null;
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregate_bool_exp | null;
  updated_at?: timestamp_comparison_exp | null;
  validationStatus?: turnover_invoice_validation_status_enum_comparison_exp | null;
  workspaceId?: String_comparison_exp | null;
}

/** columns and relationships of "turnoverinvoice_details" */
export interface turnoverinvoice_detailsGenqlSelection {
  ack_date?: boolean | number;
  ack_no?: boolean | number;
  bank_details?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  buyerdetails?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  company_name?: boolean | number;
  created_at?: boolean | number;
  dispatch_date?: boolean | number;
  dispatch_details?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  distributordetails?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  eWayBillNo?: boolean | number;
  id?: boolean | number;
  invoice_id?: boolean | number;
  irn_number?: boolean | number;
  reverse_charge?: boolean | number;
  shipping_address?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  transporter?: boolean | number;
  /** An object relationship */
  turnoverinvoice?: turnoverinvoiceGenqlSelection;
  updated_at?: boolean | number;
  vehicleNo?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnoverinvoice_details" */
export interface turnoverinvoice_details_aggregateGenqlSelection {
  aggregate?: turnoverinvoice_details_aggregate_fieldsGenqlSelection;
  nodes?: turnoverinvoice_detailsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnoverinvoice_details" */
export interface turnoverinvoice_details_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: turnoverinvoice_details_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnoverinvoice_details_max_fieldsGenqlSelection;
  min?: turnoverinvoice_details_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Boolean expression to filter rows from the table "turnoverinvoice_details". All fields are combined with a logical 'AND'. */
export interface turnoverinvoice_details_bool_exp {
  _and?: turnoverinvoice_details_bool_exp[] | null;
  _not?: turnoverinvoice_details_bool_exp | null;
  _or?: turnoverinvoice_details_bool_exp[] | null;
  ack_date?: date_comparison_exp | null;
  ack_no?: String_comparison_exp | null;
  bank_details?: json_comparison_exp | null;
  buyerdetails?: json_comparison_exp | null;
  company_name?: String_comparison_exp | null;
  created_at?: timestamp_comparison_exp | null;
  dispatch_date?: date_comparison_exp | null;
  dispatch_details?: json_comparison_exp | null;
  distributordetails?: json_comparison_exp | null;
  eWayBillNo?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  invoice_id?: uuid_comparison_exp | null;
  irn_number?: String_comparison_exp | null;
  reverse_charge?: String_comparison_exp | null;
  shipping_address?: json_comparison_exp | null;
  transporter?: String_comparison_exp | null;
  turnoverinvoice?: turnoverinvoice_bool_exp | null;
  updated_at?: timestamp_comparison_exp | null;
  vehicleNo?: String_comparison_exp | null;
}

/** input type for inserting data into table "turnoverinvoice_details" */
export interface turnoverinvoice_details_insert_input {
  ack_date?: Scalars['date'] | null;
  ack_no?: Scalars['String'] | null;
  bank_details?: Scalars['json'] | null;
  buyerdetails?: Scalars['json'] | null;
  company_name?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  dispatch_date?: Scalars['date'] | null;
  dispatch_details?: Scalars['json'] | null;
  distributordetails?: Scalars['json'] | null;
  eWayBillNo?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  irn_number?: Scalars['String'] | null;
  reverse_charge?: Scalars['String'] | null;
  shipping_address?: Scalars['json'] | null;
  transporter?: Scalars['String'] | null;
  turnoverinvoice?: turnoverinvoice_obj_rel_insert_input | null;
  updated_at?: Scalars['timestamp'] | null;
  vehicleNo?: Scalars['String'] | null;
}

/** aggregate max on columns */
export interface turnoverinvoice_details_max_fieldsGenqlSelection {
  ack_date?: boolean | number;
  ack_no?: boolean | number;
  company_name?: boolean | number;
  created_at?: boolean | number;
  dispatch_date?: boolean | number;
  eWayBillNo?: boolean | number;
  id?: boolean | number;
  invoice_id?: boolean | number;
  irn_number?: boolean | number;
  reverse_charge?: boolean | number;
  transporter?: boolean | number;
  updated_at?: boolean | number;
  vehicleNo?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnoverinvoice_details_min_fieldsGenqlSelection {
  ack_date?: boolean | number;
  ack_no?: boolean | number;
  company_name?: boolean | number;
  created_at?: boolean | number;
  dispatch_date?: boolean | number;
  eWayBillNo?: boolean | number;
  id?: boolean | number;
  invoice_id?: boolean | number;
  irn_number?: boolean | number;
  reverse_charge?: boolean | number;
  transporter?: boolean | number;
  updated_at?: boolean | number;
  vehicleNo?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnoverinvoice_details" */
export interface turnoverinvoice_details_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnoverinvoice_detailsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** input type for inserting object relation for remote table "turnoverinvoice_details" */
export interface turnoverinvoice_details_obj_rel_insert_input {
  data: turnoverinvoice_details_insert_input;
  /** upsert condition */
  on_conflict?: turnoverinvoice_details_on_conflict | null;
}

/** on_conflict condition type for table "turnoverinvoice_details" */
export interface turnoverinvoice_details_on_conflict {
  constraint: turnoverinvoice_details_constraint;
  update_columns?: turnoverinvoice_details_update_column[];
  where?: turnoverinvoice_details_bool_exp | null;
}

/** Ordering options when selecting data from "turnoverinvoice_details". */
export interface turnoverinvoice_details_order_by {
  ack_date?: order_by | null;
  ack_no?: order_by | null;
  bank_details?: order_by | null;
  buyerdetails?: order_by | null;
  company_name?: order_by | null;
  created_at?: order_by | null;
  dispatch_date?: order_by | null;
  dispatch_details?: order_by | null;
  distributordetails?: order_by | null;
  eWayBillNo?: order_by | null;
  id?: order_by | null;
  invoice_id?: order_by | null;
  irn_number?: order_by | null;
  reverse_charge?: order_by | null;
  shipping_address?: order_by | null;
  transporter?: order_by | null;
  turnoverinvoice?: turnoverinvoice_order_by | null;
  updated_at?: order_by | null;
  vehicleNo?: order_by | null;
}

/** primary key columns input for table: turnoverinvoice_details */
export interface turnoverinvoice_details_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnoverinvoice_details" */
export interface turnoverinvoice_details_set_input {
  ack_date?: Scalars['date'] | null;
  ack_no?: Scalars['String'] | null;
  bank_details?: Scalars['json'] | null;
  buyerdetails?: Scalars['json'] | null;
  company_name?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  dispatch_date?: Scalars['date'] | null;
  dispatch_details?: Scalars['json'] | null;
  distributordetails?: Scalars['json'] | null;
  eWayBillNo?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  irn_number?: Scalars['String'] | null;
  reverse_charge?: Scalars['String'] | null;
  shipping_address?: Scalars['json'] | null;
  transporter?: Scalars['String'] | null;
  updated_at?: Scalars['timestamp'] | null;
  vehicleNo?: Scalars['String'] | null;
}

/** Streaming cursor of the table "turnoverinvoice_details" */
export interface turnoverinvoice_details_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnoverinvoice_details_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnoverinvoice_details_stream_cursor_value_input {
  ack_date?: Scalars['date'] | null;
  ack_no?: Scalars['String'] | null;
  bank_details?: Scalars['json'] | null;
  buyerdetails?: Scalars['json'] | null;
  company_name?: Scalars['String'] | null;
  created_at?: Scalars['timestamp'] | null;
  dispatch_date?: Scalars['date'] | null;
  dispatch_details?: Scalars['json'] | null;
  distributordetails?: Scalars['json'] | null;
  eWayBillNo?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  invoice_id?: Scalars['uuid'] | null;
  irn_number?: Scalars['String'] | null;
  reverse_charge?: Scalars['String'] | null;
  shipping_address?: Scalars['json'] | null;
  transporter?: Scalars['String'] | null;
  updated_at?: Scalars['timestamp'] | null;
  vehicleNo?: Scalars['String'] | null;
}

export interface turnoverinvoice_details_updates {
  /** sets the columns of the filtered rows to the given values */
  _set?: turnoverinvoice_details_set_input | null;
  /** filter the rows which have to be updated */
  where: turnoverinvoice_details_bool_exp;
}

/** columns and relationships of "turnoverinvoice_history" */
export interface turnoverinvoice_historyGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  changed_fields?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  new_data?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  old_data?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnoverinvoice_history" */
export interface turnoverinvoice_history_aggregateGenqlSelection {
  aggregate?: turnoverinvoice_history_aggregate_fieldsGenqlSelection;
  nodes?: turnoverinvoice_historyGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnoverinvoice_history" */
export interface turnoverinvoice_history_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: turnoverinvoice_history_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnoverinvoice_history_max_fieldsGenqlSelection;
  min?: turnoverinvoice_history_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** append existing jsonb value of filtered columns with new jsonb value */
export interface turnoverinvoice_history_append_input {
  changed_fields?: Scalars['jsonb'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** Boolean expression to filter rows from the table "turnoverinvoice_history". All fields are combined with a logical 'AND'. */
export interface turnoverinvoice_history_bool_exp {
  _and?: turnoverinvoice_history_bool_exp[] | null;
  _not?: turnoverinvoice_history_bool_exp | null;
  _or?: turnoverinvoice_history_bool_exp[] | null;
  action?: String_comparison_exp | null;
  changed_by?: String_comparison_exp | null;
  changed_by_type?: String_comparison_exp | null;
  changed_fields?: jsonb_comparison_exp | null;
  created_at?: timestamptz_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  invoiceid?: uuid_comparison_exp | null;
  new_data?: jsonb_comparison_exp | null;
  old_data?: jsonb_comparison_exp | null;
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export interface turnoverinvoice_history_delete_at_path_input {
  changed_fields?: Scalars['String'][] | null;
  new_data?: Scalars['String'][] | null;
  old_data?: Scalars['String'][] | null;
}

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export interface turnoverinvoice_history_delete_elem_input {
  changed_fields?: Scalars['Int'] | null;
  new_data?: Scalars['Int'] | null;
  old_data?: Scalars['Int'] | null;
}

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export interface turnoverinvoice_history_delete_key_input {
  changed_fields?: Scalars['String'] | null;
  new_data?: Scalars['String'] | null;
  old_data?: Scalars['String'] | null;
}

/** input type for inserting data into table "turnoverinvoice_history" */
export interface turnoverinvoice_history_insert_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** aggregate max on columns */
export interface turnoverinvoice_history_max_fieldsGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnoverinvoice_history_min_fieldsGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnoverinvoice_history" */
export interface turnoverinvoice_history_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnoverinvoice_historyGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnoverinvoice_history" */
export interface turnoverinvoice_history_on_conflict {
  constraint: turnoverinvoice_history_constraint;
  update_columns?: turnoverinvoice_history_update_column[];
  where?: turnoverinvoice_history_bool_exp | null;
}

/** Ordering options when selecting data from "turnoverinvoice_history". */
export interface turnoverinvoice_history_order_by {
  action?: order_by | null;
  changed_by?: order_by | null;
  changed_by_type?: order_by | null;
  changed_fields?: order_by | null;
  created_at?: order_by | null;
  id?: order_by | null;
  invoiceid?: order_by | null;
  new_data?: order_by | null;
  old_data?: order_by | null;
}

/** primary key columns input for table: turnoverinvoice_history */
export interface turnoverinvoice_history_pk_columns_input {
  id: Scalars['uuid'];
}

/** prepend existing jsonb value of filtered columns with new jsonb value */
export interface turnoverinvoice_history_prepend_input {
  changed_fields?: Scalars['jsonb'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** input type for updating data in table "turnoverinvoice_history" */
export interface turnoverinvoice_history_set_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** Streaming cursor of the table "turnoverinvoice_history" */
export interface turnoverinvoice_history_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnoverinvoice_history_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnoverinvoice_history_stream_cursor_value_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

export interface turnoverinvoice_history_updates {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: turnoverinvoice_history_append_input | null;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: turnoverinvoice_history_delete_at_path_input | null;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: turnoverinvoice_history_delete_elem_input | null;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: turnoverinvoice_history_delete_key_input | null;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: turnoverinvoice_history_prepend_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnoverinvoice_history_set_input | null;
  /** filter the rows which have to be updated */
  where: turnoverinvoice_history_bool_exp;
}

/** input type for incrementing numeric columns in table "turnoverinvoice" */
export interface turnoverinvoice_inc_input {
  cess?: Scalars['Int'] | null;
  cgst?: Scalars['numeric'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  freight_charges?: Scalars['Int'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  igst?: Scalars['numeric'] | null;
  invoice_amount?: Scalars['numeric'] | null;
  roundOff?: Scalars['numeric'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  sgst?: Scalars['numeric'] | null;
  taxableValue?: Scalars['numeric'] | null;
  total_quantity?: Scalars['Int'] | null;
}

/** input type for inserting data into table "turnoverinvoice" */
export interface turnoverinvoice_insert_input {
  approved_rejected_by?: Scalars['String'] | null;
  approved_rejected_by_name?: Scalars['String'] | null;
  approved_rejected_date?: Scalars['date'] | null;
  buyername?: Scalars['String'] | null;
  cess?: Scalars['Int'] | null;
  cfa_id?: Scalars['String'] | null;
  cgst?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  customerId?: Scalars['String'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  evaluate_status?: Scalars['Boolean'] | null;
  freight_charges?: Scalars['Int'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  invoice_amount?: Scalars['numeric'] | null;
  invoice_date?: Scalars['date'] | null;
  invoice_file?: Scalars['String'][] | null;
  invoice_number?: Scalars['String'] | null;
  invoice_validation_status?: invoice_validation_status_arr_rel_insert_input | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  remark?: Scalars['String'] | null;
  roundOff?: Scalars['numeric'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  sellername?: Scalars['String'] | null;
  sgst?: Scalars['numeric'] | null;
  status?: Scalars['String'] | null;
  submittedby?: Scalars['String'] | null;
  tax_amount_in_words?: Scalars['String'] | null;
  taxableValue?: Scalars['numeric'] | null;
  total_amount_in_words?: Scalars['String'] | null;
  total_quantity?: Scalars['Int'] | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_obj_rel_insert_input | null;
  turnoverinvoice_detail?: turnoverinvoice_details_obj_rel_insert_input | null;
  turnoverinvoice_lines?: turnoverinvoice_line_arr_rel_insert_input | null;
  updated_at?: Scalars['timestamp'] | null;
  validationStatus?: turnover_invoice_validation_status_enum | null;
  workspaceId?: Scalars['String'] | null;
}

/** columns and relationships of "turnoverinvoice_line" */
export interface turnoverinvoice_lineGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  hsn_code?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  invoice_id?: boolean | number;
  /** An array relationship */
  invoice_line_validation_status?: invoice_line_validation_statusGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  /** An aggregate relationship */
  invoice_line_validation_status_aggregate?: invoice_line_validation_status_aggregateGenqlSelection & {
    __args?: {
      /** distinct select on columns */
      distinct_on?: invoice_line_validation_status_select_column[] | null;
      /** limit the number of rows returned */
      limit?: Scalars['Int'] | null;
      /** skip the first n rows. Use only with order_by */
      offset?: Scalars['Int'] | null;
      /** sort the rows by one or more columns */
      order_by?: invoice_line_validation_status_order_by[] | null;
      /** filter the rows returned */
      where?: invoice_line_validation_status_bool_exp | null;
    };
  };
  issues?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  lastUpdatedBy?: boolean | number;
  mapped_product_name?: boolean | number;
  product_name?: boolean | number;
  product_variant_id?: boolean | number;
  quantity?: boolean | number;
  remark?: boolean | number;
  scheme_id?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  sku_code?: boolean | number;
  status?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  /** An object relationship */
  turnover_scheme?: turnover_schemeGenqlSelection;
  /** An object relationship */
  turnoverinvoice?: turnoverinvoiceGenqlSelection;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  uom?: boolean | number;
  updated_at?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnoverinvoice_line" */
export interface turnoverinvoice_line_aggregateGenqlSelection {
  aggregate?: turnoverinvoice_line_aggregate_fieldsGenqlSelection;
  nodes?: turnoverinvoice_lineGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface turnoverinvoice_line_aggregate_bool_exp {
  count?: turnoverinvoice_line_aggregate_bool_exp_count | null;
}

export interface turnoverinvoice_line_aggregate_bool_exp_count {
  arguments?: turnoverinvoice_line_select_column[] | null;
  distinct?: Scalars['Boolean'] | null;
  filter?: turnoverinvoice_line_bool_exp | null;
  predicate: Int_comparison_exp;
}

/** aggregate fields of "turnoverinvoice_line" */
export interface turnoverinvoice_line_aggregate_fieldsGenqlSelection {
  avg?: turnoverinvoice_line_avg_fieldsGenqlSelection;
  count?:
    | {
        __args: {
          columns?: turnoverinvoice_line_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnoverinvoice_line_max_fieldsGenqlSelection;
  min?: turnoverinvoice_line_min_fieldsGenqlSelection;
  stddev?: turnoverinvoice_line_stddev_fieldsGenqlSelection;
  stddev_pop?: turnoverinvoice_line_stddev_pop_fieldsGenqlSelection;
  stddev_samp?: turnoverinvoice_line_stddev_samp_fieldsGenqlSelection;
  sum?: turnoverinvoice_line_sum_fieldsGenqlSelection;
  var_pop?: turnoverinvoice_line_var_pop_fieldsGenqlSelection;
  var_samp?: turnoverinvoice_line_var_samp_fieldsGenqlSelection;
  variance?: turnoverinvoice_line_variance_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by aggregate values of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_aggregate_order_by {
  avg?: turnoverinvoice_line_avg_order_by | null;
  count?: order_by | null;
  max?: turnoverinvoice_line_max_order_by | null;
  min?: turnoverinvoice_line_min_order_by | null;
  stddev?: turnoverinvoice_line_stddev_order_by | null;
  stddev_pop?: turnoverinvoice_line_stddev_pop_order_by | null;
  stddev_samp?: turnoverinvoice_line_stddev_samp_order_by | null;
  sum?: turnoverinvoice_line_sum_order_by | null;
  var_pop?: turnoverinvoice_line_var_pop_order_by | null;
  var_samp?: turnoverinvoice_line_var_samp_order_by | null;
  variance?: turnoverinvoice_line_variance_order_by | null;
}

/** input type for inserting array relation for remote table "turnoverinvoice_line" */
export interface turnoverinvoice_line_arr_rel_insert_input {
  data: turnoverinvoice_line_insert_input[];
  /** upsert condition */
  on_conflict?: turnoverinvoice_line_on_conflict | null;
}

/** aggregate avg on columns */
export interface turnoverinvoice_line_avg_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by avg() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_avg_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** Boolean expression to filter rows from the table "turnoverinvoice_line". All fields are combined with a logical 'AND'. */
export interface turnoverinvoice_line_bool_exp {
  _and?: turnoverinvoice_line_bool_exp[] | null;
  _not?: turnoverinvoice_line_bool_exp | null;
  _or?: turnoverinvoice_line_bool_exp[] | null;
  cgst?: numeric_comparison_exp | null;
  cgst_percentage?: numeric_comparison_exp | null;
  contribution?: numeric_comparison_exp | null;
  created_at?: timestamp_comparison_exp | null;
  cumulative_discount?: numeric_comparison_exp | null;
  discount?: numeric_comparison_exp | null;
  discount_amount?: numeric_comparison_exp | null;
  gst_amount?: numeric_comparison_exp | null;
  gst_percentage?: numeric_comparison_exp | null;
  header_discount_amount?: numeric_comparison_exp | null;
  header_discount_percentage?: numeric_comparison_exp | null;
  hsn_code?: String_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  igst?: numeric_comparison_exp | null;
  igst_percentage?: numeric_comparison_exp | null;
  invoice_id?: uuid_comparison_exp | null;
  invoice_line_validation_status?: invoice_line_validation_status_bool_exp | null;
  invoice_line_validation_status_aggregate?: invoice_line_validation_status_aggregate_bool_exp | null;
  issues?: json_comparison_exp | null;
  lastUpdatedBy?: String_comparison_exp | null;
  mapped_product_name?: String_comparison_exp | null;
  product_name?: String_comparison_exp | null;
  product_variant_id?: String_comparison_exp | null;
  quantity?: Int_comparison_exp | null;
  remark?: String_comparison_exp | null;
  scheme_id?: uuid_comparison_exp | null;
  secondary_discount?: numeric_comparison_exp | null;
  serial_no?: Int_comparison_exp | null;
  sgst?: numeric_comparison_exp | null;
  sgst_percentage?: numeric_comparison_exp | null;
  sku_code?: String_comparison_exp | null;
  status?: String_comparison_exp | null;
  taxable_value?: numeric_comparison_exp | null;
  total_amount?: numeric_comparison_exp | null;
  total_amount_with_tax?: numeric_comparison_exp | null;
  turnover_scheme?: turnover_scheme_bool_exp | null;
  turnoverinvoice?: turnoverinvoice_bool_exp | null;
  unit_price?: numeric_comparison_exp | null;
  unit_price_with_tax?: numeric_comparison_exp | null;
  uom?: String_comparison_exp | null;
  updated_at?: timestamp_comparison_exp | null;
}

/** input type for incrementing numeric columns in table "turnoverinvoice_line" */
export interface turnoverinvoice_line_inc_input {
  cgst?: Scalars['numeric'] | null;
  cgst_percentage?: Scalars['numeric'] | null;
  contribution?: Scalars['numeric'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  header_discount_amount?: Scalars['numeric'] | null;
  header_discount_percentage?: Scalars['numeric'] | null;
  igst?: Scalars['numeric'] | null;
  igst_percentage?: Scalars['numeric'] | null;
  quantity?: Scalars['Int'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  serial_no?: Scalars['Int'] | null;
  sgst?: Scalars['numeric'] | null;
  sgst_percentage?: Scalars['numeric'] | null;
  taxable_value?: Scalars['numeric'] | null;
  total_amount?: Scalars['numeric'] | null;
  total_amount_with_tax?: Scalars['numeric'] | null;
  unit_price?: Scalars['numeric'] | null;
  unit_price_with_tax?: Scalars['numeric'] | null;
}

/** input type for inserting data into table "turnoverinvoice_line" */
export interface turnoverinvoice_line_insert_input {
  cgst?: Scalars['numeric'] | null;
  cgst_percentage?: Scalars['numeric'] | null;
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  header_discount_amount?: Scalars['numeric'] | null;
  header_discount_percentage?: Scalars['numeric'] | null;
  hsn_code?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  igst_percentage?: Scalars['numeric'] | null;
  invoice_id?: Scalars['uuid'] | null;
  invoice_line_validation_status?: invoice_line_validation_status_arr_rel_insert_input | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  mapped_product_name?: Scalars['String'] | null;
  product_name?: Scalars['String'] | null;
  product_variant_id?: Scalars['String'] | null;
  quantity?: Scalars['Int'] | null;
  remark?: Scalars['String'] | null;
  scheme_id?: Scalars['uuid'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  serial_no?: Scalars['Int'] | null;
  sgst?: Scalars['numeric'] | null;
  sgst_percentage?: Scalars['numeric'] | null;
  sku_code?: Scalars['String'] | null;
  status?: Scalars['String'] | null;
  taxable_value?: Scalars['numeric'] | null;
  total_amount?: Scalars['numeric'] | null;
  total_amount_with_tax?: Scalars['numeric'] | null;
  turnover_scheme?: turnover_scheme_obj_rel_insert_input | null;
  turnoverinvoice?: turnoverinvoice_obj_rel_insert_input | null;
  unit_price?: Scalars['numeric'] | null;
  unit_price_with_tax?: Scalars['numeric'] | null;
  uom?: Scalars['String'] | null;
  updated_at?: Scalars['timestamp'] | null;
}

/** aggregate max on columns */
export interface turnoverinvoice_line_max_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  hsn_code?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  invoice_id?: boolean | number;
  lastUpdatedBy?: boolean | number;
  mapped_product_name?: boolean | number;
  product_name?: boolean | number;
  product_variant_id?: boolean | number;
  quantity?: boolean | number;
  remark?: boolean | number;
  scheme_id?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  sku_code?: boolean | number;
  status?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  uom?: boolean | number;
  updated_at?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by max() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_max_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  created_at?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  hsn_code?: order_by | null;
  id?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  invoice_id?: order_by | null;
  lastUpdatedBy?: order_by | null;
  mapped_product_name?: order_by | null;
  product_name?: order_by | null;
  product_variant_id?: order_by | null;
  quantity?: order_by | null;
  remark?: order_by | null;
  scheme_id?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  sku_code?: order_by | null;
  status?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
  uom?: order_by | null;
  updated_at?: order_by | null;
}

/** aggregate min on columns */
export interface turnoverinvoice_line_min_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  hsn_code?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  invoice_id?: boolean | number;
  lastUpdatedBy?: boolean | number;
  mapped_product_name?: boolean | number;
  product_name?: boolean | number;
  product_variant_id?: boolean | number;
  quantity?: boolean | number;
  remark?: boolean | number;
  scheme_id?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  sku_code?: boolean | number;
  status?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  uom?: boolean | number;
  updated_at?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by min() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_min_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  created_at?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  hsn_code?: order_by | null;
  id?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  invoice_id?: order_by | null;
  lastUpdatedBy?: order_by | null;
  mapped_product_name?: order_by | null;
  product_name?: order_by | null;
  product_variant_id?: order_by | null;
  quantity?: order_by | null;
  remark?: order_by | null;
  scheme_id?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  sku_code?: order_by | null;
  status?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
  uom?: order_by | null;
  updated_at?: order_by | null;
}

/** response of any mutation on the table "turnoverinvoice_line" */
export interface turnoverinvoice_line_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnoverinvoice_lineGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnoverinvoice_line" */
export interface turnoverinvoice_line_on_conflict {
  constraint: turnoverinvoice_line_constraint;
  update_columns?: turnoverinvoice_line_update_column[];
  where?: turnoverinvoice_line_bool_exp | null;
}

/** Ordering options when selecting data from "turnoverinvoice_line". */
export interface turnoverinvoice_line_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  created_at?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  hsn_code?: order_by | null;
  id?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  invoice_id?: order_by | null;
  invoice_line_validation_status_aggregate?: invoice_line_validation_status_aggregate_order_by | null;
  issues?: order_by | null;
  lastUpdatedBy?: order_by | null;
  mapped_product_name?: order_by | null;
  product_name?: order_by | null;
  product_variant_id?: order_by | null;
  quantity?: order_by | null;
  remark?: order_by | null;
  scheme_id?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  sku_code?: order_by | null;
  status?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  turnover_scheme?: turnover_scheme_order_by | null;
  turnoverinvoice?: turnoverinvoice_order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
  uom?: order_by | null;
  updated_at?: order_by | null;
}

/** primary key columns input for table: turnoverinvoice_line */
export interface turnoverinvoice_line_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnoverinvoice_line" */
export interface turnoverinvoice_line_set_input {
  cgst?: Scalars['numeric'] | null;
  cgst_percentage?: Scalars['numeric'] | null;
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  header_discount_amount?: Scalars['numeric'] | null;
  header_discount_percentage?: Scalars['numeric'] | null;
  hsn_code?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  igst_percentage?: Scalars['numeric'] | null;
  invoice_id?: Scalars['uuid'] | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  mapped_product_name?: Scalars['String'] | null;
  product_name?: Scalars['String'] | null;
  product_variant_id?: Scalars['String'] | null;
  quantity?: Scalars['Int'] | null;
  remark?: Scalars['String'] | null;
  scheme_id?: Scalars['uuid'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  serial_no?: Scalars['Int'] | null;
  sgst?: Scalars['numeric'] | null;
  sgst_percentage?: Scalars['numeric'] | null;
  sku_code?: Scalars['String'] | null;
  status?: Scalars['String'] | null;
  taxable_value?: Scalars['numeric'] | null;
  total_amount?: Scalars['numeric'] | null;
  total_amount_with_tax?: Scalars['numeric'] | null;
  unit_price?: Scalars['numeric'] | null;
  unit_price_with_tax?: Scalars['numeric'] | null;
  uom?: Scalars['String'] | null;
  updated_at?: Scalars['timestamp'] | null;
}

/** aggregate stddev on columns */
export interface turnoverinvoice_line_stddev_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_stddev_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** aggregate stddev_pop on columns */
export interface turnoverinvoice_line_stddev_pop_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_pop() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_stddev_pop_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** aggregate stddev_samp on columns */
export interface turnoverinvoice_line_stddev_samp_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by stddev_samp() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_stddev_samp_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** Streaming cursor of the table "turnoverinvoice_line" */
export interface turnoverinvoice_line_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnoverinvoice_line_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnoverinvoice_line_stream_cursor_value_input {
  cgst?: Scalars['numeric'] | null;
  cgst_percentage?: Scalars['numeric'] | null;
  contribution?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  header_discount_amount?: Scalars['numeric'] | null;
  header_discount_percentage?: Scalars['numeric'] | null;
  hsn_code?: Scalars['String'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  igst_percentage?: Scalars['numeric'] | null;
  invoice_id?: Scalars['uuid'] | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  mapped_product_name?: Scalars['String'] | null;
  product_name?: Scalars['String'] | null;
  product_variant_id?: Scalars['String'] | null;
  quantity?: Scalars['Int'] | null;
  remark?: Scalars['String'] | null;
  scheme_id?: Scalars['uuid'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  serial_no?: Scalars['Int'] | null;
  sgst?: Scalars['numeric'] | null;
  sgst_percentage?: Scalars['numeric'] | null;
  sku_code?: Scalars['String'] | null;
  status?: Scalars['String'] | null;
  taxable_value?: Scalars['numeric'] | null;
  total_amount?: Scalars['numeric'] | null;
  total_amount_with_tax?: Scalars['numeric'] | null;
  unit_price?: Scalars['numeric'] | null;
  unit_price_with_tax?: Scalars['numeric'] | null;
  uom?: Scalars['String'] | null;
  updated_at?: Scalars['timestamp'] | null;
}

/** aggregate sum on columns */
export interface turnoverinvoice_line_sum_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by sum() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_sum_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

export interface turnoverinvoice_line_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnoverinvoice_line_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnoverinvoice_line_set_input | null;
  /** filter the rows which have to be updated */
  where: turnoverinvoice_line_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnoverinvoice_line_var_pop_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_pop() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_var_pop_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** aggregate var_samp on columns */
export interface turnoverinvoice_line_var_samp_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by var_samp() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_var_samp_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** aggregate variance on columns */
export interface turnoverinvoice_line_variance_fieldsGenqlSelection {
  cgst?: boolean | number;
  cgst_percentage?: boolean | number;
  contribution?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  header_discount_amount?: boolean | number;
  header_discount_percentage?: boolean | number;
  igst?: boolean | number;
  igst_percentage?: boolean | number;
  quantity?: boolean | number;
  secondary_discount?: boolean | number;
  serial_no?: boolean | number;
  sgst?: boolean | number;
  sgst_percentage?: boolean | number;
  taxable_value?: boolean | number;
  total_amount?: boolean | number;
  total_amount_with_tax?: boolean | number;
  unit_price?: boolean | number;
  unit_price_with_tax?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** order by variance() on columns of table "turnoverinvoice_line" */
export interface turnoverinvoice_line_variance_order_by {
  cgst?: order_by | null;
  cgst_percentage?: order_by | null;
  contribution?: order_by | null;
  cumulative_discount?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  header_discount_amount?: order_by | null;
  header_discount_percentage?: order_by | null;
  igst?: order_by | null;
  igst_percentage?: order_by | null;
  quantity?: order_by | null;
  secondary_discount?: order_by | null;
  serial_no?: order_by | null;
  sgst?: order_by | null;
  sgst_percentage?: order_by | null;
  taxable_value?: order_by | null;
  total_amount?: order_by | null;
  total_amount_with_tax?: order_by | null;
  unit_price?: order_by | null;
  unit_price_with_tax?: order_by | null;
}

/** aggregate max on columns */
export interface turnoverinvoice_max_fieldsGenqlSelection {
  approved_rejected_by?: boolean | number;
  approved_rejected_by_name?: boolean | number;
  approved_rejected_date?: boolean | number;
  buyername?: boolean | number;
  cess?: boolean | number;
  cfa_id?: boolean | number;
  cgst?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  customerId?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  invoice_date?: boolean | number;
  invoice_file?: boolean | number;
  invoice_number?: boolean | number;
  lastUpdatedBy?: boolean | number;
  remark?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sellername?: boolean | number;
  sgst?: boolean | number;
  status?: boolean | number;
  submittedby?: boolean | number;
  tax_amount_in_words?: boolean | number;
  taxableValue?: boolean | number;
  total_amount_in_words?: boolean | number;
  total_quantity?: boolean | number;
  updated_at?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnoverinvoice_min_fieldsGenqlSelection {
  approved_rejected_by?: boolean | number;
  approved_rejected_by_name?: boolean | number;
  approved_rejected_date?: boolean | number;
  buyername?: boolean | number;
  cess?: boolean | number;
  cfa_id?: boolean | number;
  cgst?: boolean | number;
  created_at?: boolean | number;
  cumulative_discount?: boolean | number;
  customerId?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  id?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  invoice_date?: boolean | number;
  invoice_file?: boolean | number;
  invoice_number?: boolean | number;
  lastUpdatedBy?: boolean | number;
  remark?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sellername?: boolean | number;
  sgst?: boolean | number;
  status?: boolean | number;
  submittedby?: boolean | number;
  tax_amount_in_words?: boolean | number;
  taxableValue?: boolean | number;
  total_amount_in_words?: boolean | number;
  total_quantity?: boolean | number;
  updated_at?: boolean | number;
  workspaceId?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnoverinvoice" */
export interface turnoverinvoice_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnoverinvoiceGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** input type for inserting object relation for remote table "turnoverinvoice" */
export interface turnoverinvoice_obj_rel_insert_input {
  data: turnoverinvoice_insert_input;
  /** upsert condition */
  on_conflict?: turnoverinvoice_on_conflict | null;
}

/** on_conflict condition type for table "turnoverinvoice" */
export interface turnoverinvoice_on_conflict {
  constraint: turnoverinvoice_constraint;
  update_columns?: turnoverinvoice_update_column[];
  where?: turnoverinvoice_bool_exp | null;
}

/** Ordering options when selecting data from "turnoverinvoice". */
export interface turnoverinvoice_order_by {
  approved_rejected_by?: order_by | null;
  approved_rejected_by_name?: order_by | null;
  approved_rejected_date?: order_by | null;
  buyername?: order_by | null;
  cess?: order_by | null;
  cfa_id?: order_by | null;
  cgst?: order_by | null;
  created_at?: order_by | null;
  cumulative_discount?: order_by | null;
  customerId?: order_by | null;
  discount?: order_by | null;
  discount_amount?: order_by | null;
  evaluate_status?: order_by | null;
  freight_charges?: order_by | null;
  gst_amount?: order_by | null;
  gst_percentage?: order_by | null;
  id?: order_by | null;
  igst?: order_by | null;
  invoice_amount?: order_by | null;
  invoice_date?: order_by | null;
  invoice_file?: order_by | null;
  invoice_number?: order_by | null;
  invoice_validation_status_aggregate?: invoice_validation_status_aggregate_order_by | null;
  issues?: order_by | null;
  lastUpdatedBy?: order_by | null;
  remark?: order_by | null;
  roundOff?: order_by | null;
  secondary_discount?: order_by | null;
  sellername?: order_by | null;
  sgst?: order_by | null;
  status?: order_by | null;
  submittedby?: order_by | null;
  tax_amount_in_words?: order_by | null;
  taxableValue?: order_by | null;
  total_amount_in_words?: order_by | null;
  total_quantity?: order_by | null;
  turnover_invoice_validation_status?: turnover_invoice_validation_status_order_by | null;
  turnoverinvoice_detail?: turnoverinvoice_details_order_by | null;
  turnoverinvoice_lines_aggregate?: turnoverinvoice_line_aggregate_order_by | null;
  updated_at?: order_by | null;
  validationStatus?: order_by | null;
  workspaceId?: order_by | null;
}

/** primary key columns input for table: turnoverinvoice */
export interface turnoverinvoice_pk_columns_input {
  id: Scalars['uuid'];
}

/** input type for updating data in table "turnoverinvoice" */
export interface turnoverinvoice_set_input {
  approved_rejected_by?: Scalars['String'] | null;
  approved_rejected_by_name?: Scalars['String'] | null;
  approved_rejected_date?: Scalars['date'] | null;
  buyername?: Scalars['String'] | null;
  cess?: Scalars['Int'] | null;
  cfa_id?: Scalars['String'] | null;
  cgst?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  customerId?: Scalars['String'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  evaluate_status?: Scalars['Boolean'] | null;
  freight_charges?: Scalars['Int'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  invoice_amount?: Scalars['numeric'] | null;
  invoice_date?: Scalars['date'] | null;
  invoice_file?: Scalars['String'][] | null;
  invoice_number?: Scalars['String'] | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  remark?: Scalars['String'] | null;
  roundOff?: Scalars['numeric'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  sellername?: Scalars['String'] | null;
  sgst?: Scalars['numeric'] | null;
  status?: Scalars['String'] | null;
  submittedby?: Scalars['String'] | null;
  tax_amount_in_words?: Scalars['String'] | null;
  taxableValue?: Scalars['numeric'] | null;
  total_amount_in_words?: Scalars['String'] | null;
  total_quantity?: Scalars['Int'] | null;
  updated_at?: Scalars['timestamp'] | null;
  validationStatus?: turnover_invoice_validation_status_enum | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate stddev on columns */
export interface turnoverinvoice_stddev_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_pop on columns */
export interface turnoverinvoice_stddev_pop_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate stddev_samp on columns */
export interface turnoverinvoice_stddev_samp_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** Streaming cursor of the table "turnoverinvoice" */
export interface turnoverinvoice_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnoverinvoice_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnoverinvoice_stream_cursor_value_input {
  approved_rejected_by?: Scalars['String'] | null;
  approved_rejected_by_name?: Scalars['String'] | null;
  approved_rejected_date?: Scalars['date'] | null;
  buyername?: Scalars['String'] | null;
  cess?: Scalars['Int'] | null;
  cfa_id?: Scalars['String'] | null;
  cgst?: Scalars['numeric'] | null;
  created_at?: Scalars['timestamp'] | null;
  cumulative_discount?: Scalars['numeric'] | null;
  customerId?: Scalars['String'] | null;
  discount?: Scalars['numeric'] | null;
  discount_amount?: Scalars['numeric'] | null;
  evaluate_status?: Scalars['Boolean'] | null;
  freight_charges?: Scalars['Int'] | null;
  gst_amount?: Scalars['numeric'] | null;
  gst_percentage?: Scalars['numeric'] | null;
  id?: Scalars['uuid'] | null;
  igst?: Scalars['numeric'] | null;
  invoice_amount?: Scalars['numeric'] | null;
  invoice_date?: Scalars['date'] | null;
  invoice_file?: Scalars['String'][] | null;
  invoice_number?: Scalars['String'] | null;
  issues?: Scalars['json'] | null;
  lastUpdatedBy?: Scalars['String'] | null;
  remark?: Scalars['String'] | null;
  roundOff?: Scalars['numeric'] | null;
  secondary_discount?: Scalars['numeric'] | null;
  sellername?: Scalars['String'] | null;
  sgst?: Scalars['numeric'] | null;
  status?: Scalars['String'] | null;
  submittedby?: Scalars['String'] | null;
  tax_amount_in_words?: Scalars['String'] | null;
  taxableValue?: Scalars['numeric'] | null;
  total_amount_in_words?: Scalars['String'] | null;
  total_quantity?: Scalars['Int'] | null;
  updated_at?: Scalars['timestamp'] | null;
  validationStatus?: turnover_invoice_validation_status_enum | null;
  workspaceId?: Scalars['String'] | null;
}

/** aggregate sum on columns */
export interface turnoverinvoice_sum_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

export interface turnoverinvoice_updates {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: turnoverinvoice_inc_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnoverinvoice_set_input | null;
  /** filter the rows which have to be updated */
  where: turnoverinvoice_bool_exp;
}

/** aggregate var_pop on columns */
export interface turnoverinvoice_var_pop_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate var_samp on columns */
export interface turnoverinvoice_var_samp_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate variance on columns */
export interface turnoverinvoice_variance_fieldsGenqlSelection {
  cess?: boolean | number;
  cgst?: boolean | number;
  cumulative_discount?: boolean | number;
  discount?: boolean | number;
  discount_amount?: boolean | number;
  freight_charges?: boolean | number;
  gst_amount?: boolean | number;
  gst_percentage?: boolean | number;
  igst?: boolean | number;
  invoice_amount?: boolean | number;
  roundOff?: boolean | number;
  secondary_discount?: boolean | number;
  sgst?: boolean | number;
  taxableValue?: boolean | number;
  total_quantity?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** columns and relationships of "turnoverline_history" */
export interface turnoverline_historyGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  changed_fields?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  new_data?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  old_data?:
    | {
        __args: {
          /** JSON select path */
          path?: Scalars['String'] | null;
        };
      }
    | boolean
    | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregated selection of "turnoverline_history" */
export interface turnoverline_history_aggregateGenqlSelection {
  aggregate?: turnoverline_history_aggregate_fieldsGenqlSelection;
  nodes?: turnoverline_historyGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate fields of "turnoverline_history" */
export interface turnoverline_history_aggregate_fieldsGenqlSelection {
  count?:
    | {
        __args: {
          columns?: turnoverline_history_select_column[] | null;
          distinct?: Scalars['Boolean'] | null;
        };
      }
    | boolean
    | number;
  max?: turnoverline_history_max_fieldsGenqlSelection;
  min?: turnoverline_history_min_fieldsGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** append existing jsonb value of filtered columns with new jsonb value */
export interface turnoverline_history_append_input {
  changed_fields?: Scalars['jsonb'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** Boolean expression to filter rows from the table "turnoverline_history". All fields are combined with a logical 'AND'. */
export interface turnoverline_history_bool_exp {
  _and?: turnoverline_history_bool_exp[] | null;
  _not?: turnoverline_history_bool_exp | null;
  _or?: turnoverline_history_bool_exp[] | null;
  action?: String_comparison_exp | null;
  changed_by?: String_comparison_exp | null;
  changed_by_type?: String_comparison_exp | null;
  changed_fields?: jsonb_comparison_exp | null;
  created_at?: timestamptz_comparison_exp | null;
  id?: uuid_comparison_exp | null;
  invoiceid?: uuid_comparison_exp | null;
  new_data?: jsonb_comparison_exp | null;
  old_data?: jsonb_comparison_exp | null;
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export interface turnoverline_history_delete_at_path_input {
  changed_fields?: Scalars['String'][] | null;
  new_data?: Scalars['String'][] | null;
  old_data?: Scalars['String'][] | null;
}

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export interface turnoverline_history_delete_elem_input {
  changed_fields?: Scalars['Int'] | null;
  new_data?: Scalars['Int'] | null;
  old_data?: Scalars['Int'] | null;
}

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export interface turnoverline_history_delete_key_input {
  changed_fields?: Scalars['String'] | null;
  new_data?: Scalars['String'] | null;
  old_data?: Scalars['String'] | null;
}

/** input type for inserting data into table "turnoverline_history" */
export interface turnoverline_history_insert_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** aggregate max on columns */
export interface turnoverline_history_max_fieldsGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** aggregate min on columns */
export interface turnoverline_history_min_fieldsGenqlSelection {
  action?: boolean | number;
  changed_by?: boolean | number;
  changed_by_type?: boolean | number;
  created_at?: boolean | number;
  id?: boolean | number;
  invoiceid?: boolean | number;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** response of any mutation on the table "turnoverline_history" */
export interface turnoverline_history_mutation_responseGenqlSelection {
  /** number of rows affected by the mutation */
  affected_rows?: boolean | number;
  /** data from the rows affected by the mutation */
  returning?: turnoverline_historyGenqlSelection;
  __typename?: boolean | number;
  __scalar?: boolean | number;
}

/** on_conflict condition type for table "turnoverline_history" */
export interface turnoverline_history_on_conflict {
  constraint: turnoverline_history_constraint;
  update_columns?: turnoverline_history_update_column[];
  where?: turnoverline_history_bool_exp | null;
}

/** Ordering options when selecting data from "turnoverline_history". */
export interface turnoverline_history_order_by {
  action?: order_by | null;
  changed_by?: order_by | null;
  changed_by_type?: order_by | null;
  changed_fields?: order_by | null;
  created_at?: order_by | null;
  id?: order_by | null;
  invoiceid?: order_by | null;
  new_data?: order_by | null;
  old_data?: order_by | null;
}

/** primary key columns input for table: turnoverline_history */
export interface turnoverline_history_pk_columns_input {
  id: Scalars['uuid'];
}

/** prepend existing jsonb value of filtered columns with new jsonb value */
export interface turnoverline_history_prepend_input {
  changed_fields?: Scalars['jsonb'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** input type for updating data in table "turnoverline_history" */
export interface turnoverline_history_set_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

/** Streaming cursor of the table "turnoverline_history" */
export interface turnoverline_history_stream_cursor_input {
  /** Stream column input with initial value */
  initial_value: turnoverline_history_stream_cursor_value_input;
  /** cursor ordering */
  ordering?: cursor_ordering | null;
}

/** Initial value of the column from where the streaming should start */
export interface turnoverline_history_stream_cursor_value_input {
  action?: Scalars['String'] | null;
  changed_by?: Scalars['String'] | null;
  changed_by_type?: Scalars['String'] | null;
  changed_fields?: Scalars['jsonb'] | null;
  created_at?: Scalars['timestamptz'] | null;
  id?: Scalars['uuid'] | null;
  invoiceid?: Scalars['uuid'] | null;
  new_data?: Scalars['jsonb'] | null;
  old_data?: Scalars['jsonb'] | null;
}

export interface turnoverline_history_updates {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: turnoverline_history_append_input | null;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: turnoverline_history_delete_at_path_input | null;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: turnoverline_history_delete_elem_input | null;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: turnoverline_history_delete_key_input | null;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: turnoverline_history_prepend_input | null;
  /** sets the columns of the filtered rows to the given values */
  _set?: turnoverline_history_set_input | null;
  /** filter the rows which have to be updated */
  where: turnoverline_history_bool_exp;
}

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export interface uuid_comparison_exp {
  _eq?: Scalars['uuid'] | null;
  _gt?: Scalars['uuid'] | null;
  _gte?: Scalars['uuid'] | null;
  _in?: Scalars['uuid'][] | null;
  _is_null?: Scalars['Boolean'] | null;
  _lt?: Scalars['uuid'] | null;
  _lte?: Scalars['uuid'] | null;
  _neq?: Scalars['uuid'] | null;
  _nin?: Scalars['uuid'][] | null;
}

export type QueryGenqlSelection = query_rootGenqlSelection;
export type MutationGenqlSelection = mutation_rootGenqlSelection;
export type SubscriptionGenqlSelection = subscription_rootGenqlSelection;

const customer_scheme_contribution_possibleTypes: string[] = [
  'customer_scheme_contribution',
];
export const iscustomer_scheme_contribution = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution"'
    );
  return customer_scheme_contribution_possibleTypes.includes(obj.__typename);
};

const customer_scheme_contribution_aggregate_possibleTypes: string[] = [
  'customer_scheme_contribution_aggregate',
];
export const iscustomer_scheme_contribution_aggregate = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_aggregate"'
    );
  return customer_scheme_contribution_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_aggregate_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_aggregate_fields',
];
export const iscustomer_scheme_contribution_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_aggregate_fields"'
    );
  return customer_scheme_contribution_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_avg_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_avg_fields',
];
export const iscustomer_scheme_contribution_avg_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_avg_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_avg_fields"'
    );
  return customer_scheme_contribution_avg_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_max_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_max_fields',
];
export const iscustomer_scheme_contribution_max_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_max_fields"'
    );
  return customer_scheme_contribution_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_min_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_min_fields',
];
export const iscustomer_scheme_contribution_min_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_min_fields"'
    );
  return customer_scheme_contribution_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_mutation_response_possibleTypes: string[] = [
  'customer_scheme_contribution_mutation_response',
];
export const iscustomer_scheme_contribution_mutation_response = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_mutation_response"'
    );
  return customer_scheme_contribution_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_stddev_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_stddev_fields',
];
export const iscustomer_scheme_contribution_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_stddev_fields"'
    );
  return customer_scheme_contribution_stddev_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_stddev_pop_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_stddev_pop_fields',
];
export const iscustomer_scheme_contribution_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_stddev_pop_fields"'
    );
  return customer_scheme_contribution_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_stddev_samp_fields_possibleTypes: string[] =
  ['customer_scheme_contribution_stddev_samp_fields'];
export const iscustomer_scheme_contribution_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_stddev_samp_fields"'
    );
  return customer_scheme_contribution_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_sum_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_sum_fields',
];
export const iscustomer_scheme_contribution_sum_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_sum_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_sum_fields"'
    );
  return customer_scheme_contribution_sum_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_var_pop_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_var_pop_fields',
];
export const iscustomer_scheme_contribution_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_var_pop_fields"'
    );
  return customer_scheme_contribution_var_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_var_samp_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_var_samp_fields',
];
export const iscustomer_scheme_contribution_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_var_samp_fields"'
    );
  return customer_scheme_contribution_var_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const customer_scheme_contribution_variance_fields_possibleTypes: string[] = [
  'customer_scheme_contribution_variance_fields',
];
export const iscustomer_scheme_contribution_variance_fields = (
  obj?: { __typename?: any } | null
): obj is customer_scheme_contribution_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "iscustomer_scheme_contribution_variance_fields"'
    );
  return customer_scheme_contribution_variance_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_line_validation_status_possibleTypes: string[] = [
  'invoice_line_validation_status',
];
export const isinvoice_line_validation_status = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status"'
    );
  return invoice_line_validation_status_possibleTypes.includes(obj.__typename);
};

const invoice_line_validation_status_aggregate_possibleTypes: string[] = [
  'invoice_line_validation_status_aggregate',
];
export const isinvoice_line_validation_status_aggregate = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status_aggregate"'
    );
  return invoice_line_validation_status_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_line_validation_status_aggregate_fields_possibleTypes: string[] =
  ['invoice_line_validation_status_aggregate_fields'];
export const isinvoice_line_validation_status_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status_aggregate_fields"'
    );
  return invoice_line_validation_status_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_line_validation_status_max_fields_possibleTypes: string[] = [
  'invoice_line_validation_status_max_fields',
];
export const isinvoice_line_validation_status_max_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status_max_fields"'
    );
  return invoice_line_validation_status_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_line_validation_status_min_fields_possibleTypes: string[] = [
  'invoice_line_validation_status_min_fields',
];
export const isinvoice_line_validation_status_min_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status_min_fields"'
    );
  return invoice_line_validation_status_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_line_validation_status_mutation_response_possibleTypes: string[] =
  ['invoice_line_validation_status_mutation_response'];
export const isinvoice_line_validation_status_mutation_response = (
  obj?: { __typename?: any } | null
): obj is invoice_line_validation_status_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_line_validation_status_mutation_response"'
    );
  return invoice_line_validation_status_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_validation_status_possibleTypes: string[] = [
  'invoice_validation_status',
];
export const isinvoice_validation_status = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isinvoice_validation_status"');
  return invoice_validation_status_possibleTypes.includes(obj.__typename);
};

const invoice_validation_status_aggregate_possibleTypes: string[] = [
  'invoice_validation_status_aggregate',
];
export const isinvoice_validation_status_aggregate = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_validation_status_aggregate"'
    );
  return invoice_validation_status_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_validation_status_aggregate_fields_possibleTypes: string[] = [
  'invoice_validation_status_aggregate_fields',
];
export const isinvoice_validation_status_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_validation_status_aggregate_fields"'
    );
  return invoice_validation_status_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_validation_status_max_fields_possibleTypes: string[] = [
  'invoice_validation_status_max_fields',
];
export const isinvoice_validation_status_max_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_validation_status_max_fields"'
    );
  return invoice_validation_status_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_validation_status_min_fields_possibleTypes: string[] = [
  'invoice_validation_status_min_fields',
];
export const isinvoice_validation_status_min_fields = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_validation_status_min_fields"'
    );
  return invoice_validation_status_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const invoice_validation_status_mutation_response_possibleTypes: string[] = [
  'invoice_validation_status_mutation_response',
];
export const isinvoice_validation_status_mutation_response = (
  obj?: { __typename?: any } | null
): obj is invoice_validation_status_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isinvoice_validation_status_mutation_response"'
    );
  return invoice_validation_status_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const mutation_root_possibleTypes: string[] = ['mutation_root'];
export const ismutation_root = (
  obj?: { __typename?: any } | null
): obj is mutation_root => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "ismutation_root"');
  return mutation_root_possibleTypes.includes(obj.__typename);
};

const query_root_possibleTypes: string[] = ['query_root'];
export const isquery_root = (
  obj?: { __typename?: any } | null
): obj is query_root => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isquery_root"');
  return query_root_possibleTypes.includes(obj.__typename);
};

const scheme_rule_type_possibleTypes: string[] = ['scheme_rule_type'];
export const isscheme_rule_type = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isscheme_rule_type"');
  return scheme_rule_type_possibleTypes.includes(obj.__typename);
};

const scheme_rule_type_aggregate_possibleTypes: string[] = [
  'scheme_rule_type_aggregate',
];
export const isscheme_rule_type_aggregate = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type_aggregate => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isscheme_rule_type_aggregate"');
  return scheme_rule_type_aggregate_possibleTypes.includes(obj.__typename);
};

const scheme_rule_type_aggregate_fields_possibleTypes: string[] = [
  'scheme_rule_type_aggregate_fields',
];
export const isscheme_rule_type_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isscheme_rule_type_aggregate_fields"'
    );
  return scheme_rule_type_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const scheme_rule_type_max_fields_possibleTypes: string[] = [
  'scheme_rule_type_max_fields',
];
export const isscheme_rule_type_max_fields = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type_max_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isscheme_rule_type_max_fields"');
  return scheme_rule_type_max_fields_possibleTypes.includes(obj.__typename);
};

const scheme_rule_type_min_fields_possibleTypes: string[] = [
  'scheme_rule_type_min_fields',
];
export const isscheme_rule_type_min_fields = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type_min_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isscheme_rule_type_min_fields"');
  return scheme_rule_type_min_fields_possibleTypes.includes(obj.__typename);
};

const scheme_rule_type_mutation_response_possibleTypes: string[] = [
  'scheme_rule_type_mutation_response',
];
export const isscheme_rule_type_mutation_response = (
  obj?: { __typename?: any } | null
): obj is scheme_rule_type_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isscheme_rule_type_mutation_response"'
    );
  return scheme_rule_type_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const subscription_root_possibleTypes: string[] = ['subscription_root'];
export const issubscription_root = (
  obj?: { __typename?: any } | null
): obj is subscription_root => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "issubscription_root"');
  return subscription_root_possibleTypes.includes(obj.__typename);
};

const turnover_customer_possibleTypes: string[] = ['turnover_customer'];
export const isturnover_customer = (
  obj?: { __typename?: any } | null
): obj is turnover_customer => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_customer"');
  return turnover_customer_possibleTypes.includes(obj.__typename);
};

const turnover_customer_aggregate_possibleTypes: string[] = [
  'turnover_customer_aggregate',
];
export const isturnover_customer_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_aggregate => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_customer_aggregate"');
  return turnover_customer_aggregate_possibleTypes.includes(obj.__typename);
};

const turnover_customer_aggregate_fields_possibleTypes: string[] = [
  'turnover_customer_aggregate_fields',
];
export const isturnover_customer_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_aggregate_fields"'
    );
  return turnover_customer_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_avg_fields_possibleTypes: string[] = [
  'turnover_customer_avg_fields',
];
export const isturnover_customer_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_avg_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_avg_fields"'
    );
  return turnover_customer_avg_fields_possibleTypes.includes(obj.__typename);
};

const turnover_customer_max_fields_possibleTypes: string[] = [
  'turnover_customer_max_fields',
];
export const isturnover_customer_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_max_fields"'
    );
  return turnover_customer_max_fields_possibleTypes.includes(obj.__typename);
};

const turnover_customer_min_fields_possibleTypes: string[] = [
  'turnover_customer_min_fields',
];
export const isturnover_customer_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_min_fields"'
    );
  return turnover_customer_min_fields_possibleTypes.includes(obj.__typename);
};

const turnover_customer_mutation_response_possibleTypes: string[] = [
  'turnover_customer_mutation_response',
];
export const isturnover_customer_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_mutation_response"'
    );
  return turnover_customer_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_stddev_fields_possibleTypes: string[] = [
  'turnover_customer_stddev_fields',
];
export const isturnover_customer_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_stddev_fields"'
    );
  return turnover_customer_stddev_fields_possibleTypes.includes(obj.__typename);
};

const turnover_customer_stddev_pop_fields_possibleTypes: string[] = [
  'turnover_customer_stddev_pop_fields',
];
export const isturnover_customer_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_stddev_pop_fields"'
    );
  return turnover_customer_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_stddev_samp_fields_possibleTypes: string[] = [
  'turnover_customer_stddev_samp_fields',
];
export const isturnover_customer_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_stddev_samp_fields"'
    );
  return turnover_customer_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_sum_fields_possibleTypes: string[] = [
  'turnover_customer_sum_fields',
];
export const isturnover_customer_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_sum_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_sum_fields"'
    );
  return turnover_customer_sum_fields_possibleTypes.includes(obj.__typename);
};

const turnover_customer_var_pop_fields_possibleTypes: string[] = [
  'turnover_customer_var_pop_fields',
];
export const isturnover_customer_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_var_pop_fields"'
    );
  return turnover_customer_var_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_var_samp_fields_possibleTypes: string[] = [
  'turnover_customer_var_samp_fields',
];
export const isturnover_customer_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_var_samp_fields"'
    );
  return turnover_customer_var_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_customer_variance_fields_possibleTypes: string[] = [
  'turnover_customer_variance_fields',
];
export const isturnover_customer_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_customer_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_customer_variance_fields"'
    );
  return turnover_customer_variance_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_possibleTypes: string[] = [
  'turnover_invoice_line_validation_status',
];
export const isturnover_invoice_line_validation_status = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status"'
    );
  return turnover_invoice_line_validation_status_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_aggregate_possibleTypes: string[] =
  ['turnover_invoice_line_validation_status_aggregate'];
export const isturnover_invoice_line_validation_status_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status_aggregate"'
    );
  return turnover_invoice_line_validation_status_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_aggregate_fields_possibleTypes: string[] =
  ['turnover_invoice_line_validation_status_aggregate_fields'];
export const isturnover_invoice_line_validation_status_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status_aggregate_fields"'
    );
  return turnover_invoice_line_validation_status_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_max_fields_possibleTypes: string[] =
  ['turnover_invoice_line_validation_status_max_fields'];
export const isturnover_invoice_line_validation_status_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status_max_fields"'
    );
  return turnover_invoice_line_validation_status_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_min_fields_possibleTypes: string[] =
  ['turnover_invoice_line_validation_status_min_fields'];
export const isturnover_invoice_line_validation_status_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status_min_fields"'
    );
  return turnover_invoice_line_validation_status_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_line_validation_status_mutation_response_possibleTypes: string[] =
  ['turnover_invoice_line_validation_status_mutation_response'];
export const isturnover_invoice_line_validation_status_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_line_validation_status_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_line_validation_status_mutation_response"'
    );
  return turnover_invoice_line_validation_status_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_possibleTypes: string[] = [
  'turnover_invoice_validation_status',
];
export const isturnover_invoice_validation_status = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status"'
    );
  return turnover_invoice_validation_status_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_aggregate_possibleTypes: string[] = [
  'turnover_invoice_validation_status_aggregate',
];
export const isturnover_invoice_validation_status_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status_aggregate"'
    );
  return turnover_invoice_validation_status_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_aggregate_fields_possibleTypes: string[] =
  ['turnover_invoice_validation_status_aggregate_fields'];
export const isturnover_invoice_validation_status_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status_aggregate_fields"'
    );
  return turnover_invoice_validation_status_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_max_fields_possibleTypes: string[] = [
  'turnover_invoice_validation_status_max_fields',
];
export const isturnover_invoice_validation_status_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status_max_fields"'
    );
  return turnover_invoice_validation_status_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_min_fields_possibleTypes: string[] = [
  'turnover_invoice_validation_status_min_fields',
];
export const isturnover_invoice_validation_status_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status_min_fields"'
    );
  return turnover_invoice_validation_status_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_invoice_validation_status_mutation_response_possibleTypes: string[] =
  ['turnover_invoice_validation_status_mutation_response'];
export const isturnover_invoice_validation_status_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_invoice_validation_status_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_invoice_validation_status_mutation_response"'
    );
  return turnover_invoice_validation_status_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_possibleTypes: string[] = ['turnover_scheme'];
export const isturnover_scheme = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme"');
  return turnover_scheme_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_actions_possibleTypes: string[] = [
  'turnover_scheme_actions',
];
export const isturnover_scheme_actions = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_actions"');
  return turnover_scheme_actions_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_actions_aggregate_possibleTypes: string[] = [
  'turnover_scheme_actions_aggregate',
];
export const isturnover_scheme_actions_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_aggregate"'
    );
  return turnover_scheme_actions_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_aggregate_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_aggregate_fields',
];
export const isturnover_scheme_actions_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_aggregate_fields"'
    );
  return turnover_scheme_actions_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_avg_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_avg_fields',
];
export const isturnover_scheme_actions_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_avg_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_avg_fields"'
    );
  return turnover_scheme_actions_avg_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_max_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_max_fields',
];
export const isturnover_scheme_actions_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_max_fields"'
    );
  return turnover_scheme_actions_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_min_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_min_fields',
];
export const isturnover_scheme_actions_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_min_fields"'
    );
  return turnover_scheme_actions_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_mutation_response_possibleTypes: string[] = [
  'turnover_scheme_actions_mutation_response',
];
export const isturnover_scheme_actions_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_mutation_response"'
    );
  return turnover_scheme_actions_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_stddev_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_stddev_fields',
];
export const isturnover_scheme_actions_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_stddev_fields"'
    );
  return turnover_scheme_actions_stddev_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_stddev_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_stddev_pop_fields',
];
export const isturnover_scheme_actions_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_stddev_pop_fields"'
    );
  return turnover_scheme_actions_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_stddev_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_stddev_samp_fields',
];
export const isturnover_scheme_actions_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_stddev_samp_fields"'
    );
  return turnover_scheme_actions_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_sum_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_sum_fields',
];
export const isturnover_scheme_actions_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_sum_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_sum_fields"'
    );
  return turnover_scheme_actions_sum_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_var_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_var_pop_fields',
];
export const isturnover_scheme_actions_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_var_pop_fields"'
    );
  return turnover_scheme_actions_var_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_var_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_var_samp_fields',
];
export const isturnover_scheme_actions_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_var_samp_fields"'
    );
  return turnover_scheme_actions_var_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_actions_variance_fields_possibleTypes: string[] = [
  'turnover_scheme_actions_variance_fields',
];
export const isturnover_scheme_actions_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_actions_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_actions_variance_fields"'
    );
  return turnover_scheme_actions_variance_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_aggregate_possibleTypes: string[] = [
  'turnover_scheme_aggregate',
];
export const isturnover_scheme_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_aggregate => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_aggregate"');
  return turnover_scheme_aggregate_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_aggregate_fields_possibleTypes: string[] = [
  'turnover_scheme_aggregate_fields',
];
export const isturnover_scheme_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_aggregate_fields"'
    );
  return turnover_scheme_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_avg_fields_possibleTypes: string[] = [
  'turnover_scheme_avg_fields',
];
export const isturnover_scheme_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_avg_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_avg_fields"');
  return turnover_scheme_avg_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_max_fields_possibleTypes: string[] = [
  'turnover_scheme_max_fields',
];
export const isturnover_scheme_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_max_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_max_fields"');
  return turnover_scheme_max_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_min_fields_possibleTypes: string[] = [
  'turnover_scheme_min_fields',
];
export const isturnover_scheme_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_min_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_min_fields"');
  return turnover_scheme_min_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_mutation_response_possibleTypes: string[] = [
  'turnover_scheme_mutation_response',
];
export const isturnover_scheme_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_mutation_response"'
    );
  return turnover_scheme_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_possibleTypes: string[] = ['turnover_scheme_slabs'];
export const isturnover_scheme_slabs = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_slabs"');
  return turnover_scheme_slabs_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_slabs_aggregate_possibleTypes: string[] = [
  'turnover_scheme_slabs_aggregate',
];
export const isturnover_scheme_slabs_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_aggregate"'
    );
  return turnover_scheme_slabs_aggregate_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_slabs_aggregate_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_aggregate_fields',
];
export const isturnover_scheme_slabs_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_aggregate_fields"'
    );
  return turnover_scheme_slabs_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_avg_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_avg_fields',
];
export const isturnover_scheme_slabs_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_avg_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_avg_fields"'
    );
  return turnover_scheme_slabs_avg_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_max_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_max_fields',
];
export const isturnover_scheme_slabs_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_max_fields"'
    );
  return turnover_scheme_slabs_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_min_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_min_fields',
];
export const isturnover_scheme_slabs_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_min_fields"'
    );
  return turnover_scheme_slabs_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_mutation_response_possibleTypes: string[] = [
  'turnover_scheme_slabs_mutation_response',
];
export const isturnover_scheme_slabs_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_mutation_response"'
    );
  return turnover_scheme_slabs_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_stddev_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_stddev_fields',
];
export const isturnover_scheme_slabs_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_stddev_fields"'
    );
  return turnover_scheme_slabs_stddev_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_stddev_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_stddev_pop_fields',
];
export const isturnover_scheme_slabs_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_stddev_pop_fields"'
    );
  return turnover_scheme_slabs_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_stddev_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_stddev_samp_fields',
];
export const isturnover_scheme_slabs_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_stddev_samp_fields"'
    );
  return turnover_scheme_slabs_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_sum_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_sum_fields',
];
export const isturnover_scheme_slabs_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_sum_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_sum_fields"'
    );
  return turnover_scheme_slabs_sum_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_var_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_var_pop_fields',
];
export const isturnover_scheme_slabs_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_var_pop_fields"'
    );
  return turnover_scheme_slabs_var_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_var_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_var_samp_fields',
];
export const isturnover_scheme_slabs_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_var_samp_fields"'
    );
  return turnover_scheme_slabs_var_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_slabs_variance_fields_possibleTypes: string[] = [
  'turnover_scheme_slabs_variance_fields',
];
export const isturnover_scheme_slabs_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_slabs_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_slabs_variance_fields"'
    );
  return turnover_scheme_slabs_variance_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_stddev_fields_possibleTypes: string[] = [
  'turnover_scheme_stddev_fields',
];
export const isturnover_scheme_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_stddev_fields"'
    );
  return turnover_scheme_stddev_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_stddev_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_stddev_pop_fields',
];
export const isturnover_scheme_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_stddev_pop_fields"'
    );
  return turnover_scheme_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_stddev_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_stddev_samp_fields',
];
export const isturnover_scheme_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_stddev_samp_fields"'
    );
  return turnover_scheme_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_sum_fields_possibleTypes: string[] = [
  'turnover_scheme_sum_fields',
];
export const isturnover_scheme_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_sum_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_sum_fields"');
  return turnover_scheme_sum_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_type_possibleTypes: string[] = ['turnover_scheme_type'];
export const isturnover_scheme_type = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnover_scheme_type"');
  return turnover_scheme_type_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_type_aggregate_possibleTypes: string[] = [
  'turnover_scheme_type_aggregate',
];
export const isturnover_scheme_type_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_type_aggregate"'
    );
  return turnover_scheme_type_aggregate_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_type_aggregate_fields_possibleTypes: string[] = [
  'turnover_scheme_type_aggregate_fields',
];
export const isturnover_scheme_type_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_type_aggregate_fields"'
    );
  return turnover_scheme_type_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_type_max_fields_possibleTypes: string[] = [
  'turnover_scheme_type_max_fields',
];
export const isturnover_scheme_type_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_type_max_fields"'
    );
  return turnover_scheme_type_max_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_type_min_fields_possibleTypes: string[] = [
  'turnover_scheme_type_min_fields',
];
export const isturnover_scheme_type_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_type_min_fields"'
    );
  return turnover_scheme_type_min_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_type_mutation_response_possibleTypes: string[] = [
  'turnover_scheme_type_mutation_response',
];
export const isturnover_scheme_type_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_type_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_type_mutation_response"'
    );
  return turnover_scheme_type_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnover_scheme_var_pop_fields_possibleTypes: string[] = [
  'turnover_scheme_var_pop_fields',
];
export const isturnover_scheme_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_var_pop_fields"'
    );
  return turnover_scheme_var_pop_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_var_samp_fields_possibleTypes: string[] = [
  'turnover_scheme_var_samp_fields',
];
export const isturnover_scheme_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_var_samp_fields"'
    );
  return turnover_scheme_var_samp_fields_possibleTypes.includes(obj.__typename);
};

const turnover_scheme_variance_fields_possibleTypes: string[] = [
  'turnover_scheme_variance_fields',
];
export const isturnover_scheme_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnover_scheme_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnover_scheme_variance_fields"'
    );
  return turnover_scheme_variance_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_possibleTypes: string[] = ['turnoverinvoice'];
export const isturnoverinvoice = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice"');
  return turnoverinvoice_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_aggregate_possibleTypes: string[] = [
  'turnoverinvoice_aggregate',
];
export const isturnoverinvoice_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_aggregate => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_aggregate"');
  return turnoverinvoice_aggregate_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_aggregate_fields_possibleTypes: string[] = [
  'turnoverinvoice_aggregate_fields',
];
export const isturnoverinvoice_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_aggregate_fields"'
    );
  return turnoverinvoice_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_avg_fields_possibleTypes: string[] = [
  'turnoverinvoice_avg_fields',
];
export const isturnoverinvoice_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_avg_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_avg_fields"');
  return turnoverinvoice_avg_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_details_possibleTypes: string[] = [
  'turnoverinvoice_details',
];
export const isturnoverinvoice_details = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_details"');
  return turnoverinvoice_details_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_details_aggregate_possibleTypes: string[] = [
  'turnoverinvoice_details_aggregate',
];
export const isturnoverinvoice_details_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_details_aggregate"'
    );
  return turnoverinvoice_details_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_details_aggregate_fields_possibleTypes: string[] = [
  'turnoverinvoice_details_aggregate_fields',
];
export const isturnoverinvoice_details_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_details_aggregate_fields"'
    );
  return turnoverinvoice_details_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_details_max_fields_possibleTypes: string[] = [
  'turnoverinvoice_details_max_fields',
];
export const isturnoverinvoice_details_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_details_max_fields"'
    );
  return turnoverinvoice_details_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_details_min_fields_possibleTypes: string[] = [
  'turnoverinvoice_details_min_fields',
];
export const isturnoverinvoice_details_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_details_min_fields"'
    );
  return turnoverinvoice_details_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_details_mutation_response_possibleTypes: string[] = [
  'turnoverinvoice_details_mutation_response',
];
export const isturnoverinvoice_details_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_details_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_details_mutation_response"'
    );
  return turnoverinvoice_details_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_history_possibleTypes: string[] = [
  'turnoverinvoice_history',
];
export const isturnoverinvoice_history = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_history"');
  return turnoverinvoice_history_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_history_aggregate_possibleTypes: string[] = [
  'turnoverinvoice_history_aggregate',
];
export const isturnoverinvoice_history_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_history_aggregate"'
    );
  return turnoverinvoice_history_aggregate_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_history_aggregate_fields_possibleTypes: string[] = [
  'turnoverinvoice_history_aggregate_fields',
];
export const isturnoverinvoice_history_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_history_aggregate_fields"'
    );
  return turnoverinvoice_history_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_history_max_fields_possibleTypes: string[] = [
  'turnoverinvoice_history_max_fields',
];
export const isturnoverinvoice_history_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_history_max_fields"'
    );
  return turnoverinvoice_history_max_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_history_min_fields_possibleTypes: string[] = [
  'turnoverinvoice_history_min_fields',
];
export const isturnoverinvoice_history_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_history_min_fields"'
    );
  return turnoverinvoice_history_min_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_history_mutation_response_possibleTypes: string[] = [
  'turnoverinvoice_history_mutation_response',
];
export const isturnoverinvoice_history_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_history_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_history_mutation_response"'
    );
  return turnoverinvoice_history_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_possibleTypes: string[] = ['turnoverinvoice_line'];
export const isturnoverinvoice_line = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_line"');
  return turnoverinvoice_line_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_aggregate_possibleTypes: string[] = [
  'turnoverinvoice_line_aggregate',
];
export const isturnoverinvoice_line_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_aggregate"'
    );
  return turnoverinvoice_line_aggregate_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_aggregate_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_aggregate_fields',
];
export const isturnoverinvoice_line_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_aggregate_fields"'
    );
  return turnoverinvoice_line_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_avg_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_avg_fields',
];
export const isturnoverinvoice_line_avg_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_avg_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_avg_fields"'
    );
  return turnoverinvoice_line_avg_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_max_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_max_fields',
];
export const isturnoverinvoice_line_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_max_fields"'
    );
  return turnoverinvoice_line_max_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_min_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_min_fields',
];
export const isturnoverinvoice_line_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_min_fields"'
    );
  return turnoverinvoice_line_min_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_mutation_response_possibleTypes: string[] = [
  'turnoverinvoice_line_mutation_response',
];
export const isturnoverinvoice_line_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_mutation_response"'
    );
  return turnoverinvoice_line_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_stddev_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_stddev_fields',
];
export const isturnoverinvoice_line_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_stddev_fields"'
    );
  return turnoverinvoice_line_stddev_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_stddev_pop_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_stddev_pop_fields',
];
export const isturnoverinvoice_line_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_stddev_pop_fields"'
    );
  return turnoverinvoice_line_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_stddev_samp_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_stddev_samp_fields',
];
export const isturnoverinvoice_line_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_stddev_samp_fields"'
    );
  return turnoverinvoice_line_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_sum_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_sum_fields',
];
export const isturnoverinvoice_line_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_sum_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_sum_fields"'
    );
  return turnoverinvoice_line_sum_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_line_var_pop_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_var_pop_fields',
];
export const isturnoverinvoice_line_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_var_pop_fields"'
    );
  return turnoverinvoice_line_var_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_var_samp_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_var_samp_fields',
];
export const isturnoverinvoice_line_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_var_samp_fields"'
    );
  return turnoverinvoice_line_var_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_line_variance_fields_possibleTypes: string[] = [
  'turnoverinvoice_line_variance_fields',
];
export const isturnoverinvoice_line_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_line_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_line_variance_fields"'
    );
  return turnoverinvoice_line_variance_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_max_fields_possibleTypes: string[] = [
  'turnoverinvoice_max_fields',
];
export const isturnoverinvoice_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_max_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_max_fields"');
  return turnoverinvoice_max_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_min_fields_possibleTypes: string[] = [
  'turnoverinvoice_min_fields',
];
export const isturnoverinvoice_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_min_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_min_fields"');
  return turnoverinvoice_min_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_mutation_response_possibleTypes: string[] = [
  'turnoverinvoice_mutation_response',
];
export const isturnoverinvoice_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_mutation_response"'
    );
  return turnoverinvoice_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_stddev_fields_possibleTypes: string[] = [
  'turnoverinvoice_stddev_fields',
];
export const isturnoverinvoice_stddev_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_stddev_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_stddev_fields"'
    );
  return turnoverinvoice_stddev_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_stddev_pop_fields_possibleTypes: string[] = [
  'turnoverinvoice_stddev_pop_fields',
];
export const isturnoverinvoice_stddev_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_stddev_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_stddev_pop_fields"'
    );
  return turnoverinvoice_stddev_pop_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_stddev_samp_fields_possibleTypes: string[] = [
  'turnoverinvoice_stddev_samp_fields',
];
export const isturnoverinvoice_stddev_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_stddev_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_stddev_samp_fields"'
    );
  return turnoverinvoice_stddev_samp_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverinvoice_sum_fields_possibleTypes: string[] = [
  'turnoverinvoice_sum_fields',
];
export const isturnoverinvoice_sum_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_sum_fields => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverinvoice_sum_fields"');
  return turnoverinvoice_sum_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_var_pop_fields_possibleTypes: string[] = [
  'turnoverinvoice_var_pop_fields',
];
export const isturnoverinvoice_var_pop_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_var_pop_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_var_pop_fields"'
    );
  return turnoverinvoice_var_pop_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_var_samp_fields_possibleTypes: string[] = [
  'turnoverinvoice_var_samp_fields',
];
export const isturnoverinvoice_var_samp_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_var_samp_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_var_samp_fields"'
    );
  return turnoverinvoice_var_samp_fields_possibleTypes.includes(obj.__typename);
};

const turnoverinvoice_variance_fields_possibleTypes: string[] = [
  'turnoverinvoice_variance_fields',
];
export const isturnoverinvoice_variance_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverinvoice_variance_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverinvoice_variance_fields"'
    );
  return turnoverinvoice_variance_fields_possibleTypes.includes(obj.__typename);
};

const turnoverline_history_possibleTypes: string[] = ['turnoverline_history'];
export const isturnoverline_history = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history => {
  if (!obj?.__typename)
    throw new Error('__typename is missing in "isturnoverline_history"');
  return turnoverline_history_possibleTypes.includes(obj.__typename);
};

const turnoverline_history_aggregate_possibleTypes: string[] = [
  'turnoverline_history_aggregate',
];
export const isturnoverline_history_aggregate = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history_aggregate => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverline_history_aggregate"'
    );
  return turnoverline_history_aggregate_possibleTypes.includes(obj.__typename);
};

const turnoverline_history_aggregate_fields_possibleTypes: string[] = [
  'turnoverline_history_aggregate_fields',
];
export const isturnoverline_history_aggregate_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history_aggregate_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverline_history_aggregate_fields"'
    );
  return turnoverline_history_aggregate_fields_possibleTypes.includes(
    obj.__typename
  );
};

const turnoverline_history_max_fields_possibleTypes: string[] = [
  'turnoverline_history_max_fields',
];
export const isturnoverline_history_max_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history_max_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverline_history_max_fields"'
    );
  return turnoverline_history_max_fields_possibleTypes.includes(obj.__typename);
};

const turnoverline_history_min_fields_possibleTypes: string[] = [
  'turnoverline_history_min_fields',
];
export const isturnoverline_history_min_fields = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history_min_fields => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverline_history_min_fields"'
    );
  return turnoverline_history_min_fields_possibleTypes.includes(obj.__typename);
};

const turnoverline_history_mutation_response_possibleTypes: string[] = [
  'turnoverline_history_mutation_response',
];
export const isturnoverline_history_mutation_response = (
  obj?: { __typename?: any } | null
): obj is turnoverline_history_mutation_response => {
  if (!obj?.__typename)
    throw new Error(
      '__typename is missing in "isturnoverline_history_mutation_response"'
    );
  return turnoverline_history_mutation_response_possibleTypes.includes(
    obj.__typename
  );
};

export const enumCursorOrdering = {
  ASC: 'ASC' as const,
  DESC: 'DESC' as const,
};

export const enumCustomerSchemeContributionConstraint = {
  customer_contribution_pkey: 'customer_contribution_pkey' as const,
  customer_contribution_scheme_id_customer_id_workspaceId_key:
    'customer_contribution_scheme_id_customer_id_workspaceId_key' as const,
};

export const enumCustomerSchemeContributionSelectColumn = {
  company_name: 'company_name' as const,
  contribution: 'contribution' as const,
  contribution_sku: 'contribution_sku' as const,
  created_at: 'created_at' as const,
  customer_id: 'customer_id' as const,
  customer_name: 'customer_name' as const,
  id: 'id' as const,
  scheme_id: 'scheme_id' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumCustomerSchemeContributionUpdateColumn = {
  company_name: 'company_name' as const,
  contribution: 'contribution' as const,
  contribution_sku: 'contribution_sku' as const,
  created_at: 'created_at' as const,
  customer_id: 'customer_id' as const,
  customer_name: 'customer_name' as const,
  id: 'id' as const,
  scheme_id: 'scheme_id' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumInvoiceLineValidationStatusConstraint = {
  invoice_line_validation_status_pkey:
    'invoice_line_validation_status_pkey' as const,
};

export const enumInvoiceLineValidationStatusSelectColumn = {
  id: 'id' as const,
  is_resolved: 'is_resolved' as const,
  line_id: 'line_id' as const,
  validation_status: 'validation_status' as const,
};

export const enumInvoiceLineValidationStatusSelectColumnInvoiceLineValidationStatusAggregateBoolExpBoolAndArgumentsColumns =
  {
    is_resolved: 'is_resolved' as const,
  };

export const enumInvoiceLineValidationStatusSelectColumnInvoiceLineValidationStatusAggregateBoolExpBoolOrArgumentsColumns =
  {
    is_resolved: 'is_resolved' as const,
  };

export const enumInvoiceLineValidationStatusUpdateColumn = {
  id: 'id' as const,
  is_resolved: 'is_resolved' as const,
  line_id: 'line_id' as const,
  validation_status: 'validation_status' as const,
};

export const enumInvoiceValidationStatusConstraint = {
  invoice_validation_status_pkey: 'invoice_validation_status_pkey' as const,
};

export const enumInvoiceValidationStatusSelectColumn = {
  id: 'id' as const,
  invoice_id: 'invoice_id' as const,
  is_resolved: 'is_resolved' as const,
  validation_status: 'validation_status' as const,
};

export const enumInvoiceValidationStatusSelectColumnInvoiceValidationStatusAggregateBoolExpBoolAndArgumentsColumns =
  {
    is_resolved: 'is_resolved' as const,
  };

export const enumInvoiceValidationStatusSelectColumnInvoiceValidationStatusAggregateBoolExpBoolOrArgumentsColumns =
  {
    is_resolved: 'is_resolved' as const,
  };

export const enumInvoiceValidationStatusUpdateColumn = {
  id: 'id' as const,
  invoice_id: 'invoice_id' as const,
  is_resolved: 'is_resolved' as const,
  validation_status: 'validation_status' as const,
};

export const enumOrderBy = {
  asc: 'asc' as const,
  asc_nulls_first: 'asc_nulls_first' as const,
  asc_nulls_last: 'asc_nulls_last' as const,
  desc: 'desc' as const,
  desc_nulls_first: 'desc_nulls_first' as const,
  desc_nulls_last: 'desc_nulls_last' as const,
};

export const enumSchemeRuleTypeConstraint = {
  scheme_rule_type_pkey: 'scheme_rule_type_pkey' as const,
  scheme_rule_value_key: 'scheme_rule_value_key' as const,
};

export const enumSchemeRuleTypeEnum = {
  CUSTOM: 'CUSTOM' as const,
  INVOICE: 'INVOICE' as const,
};

export const enumSchemeRuleTypeSelectColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumSchemeRuleTypeUpdateColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverCustomerConstraint = {
  turnover_customer_pkey: 'turnover_customer_pkey' as const,
};

export const enumTurnoverCustomerSelectColumn = {
  company_name: 'company_name' as const,
  contribution_amount: 'contribution_amount' as const,
  customer_id: 'customer_id' as const,
  customer_name: 'customer_name' as const,
  id: 'id' as const,
  mapped_amount: 'mapped_amount' as const,
  scheme_count: 'scheme_count' as const,
  scheme_sku_count: 'scheme_sku_count' as const,
  total_invoice: 'total_invoice' as const,
  total_invoice_amount: 'total_invoice_amount' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumTurnoverCustomerUpdateColumn = {
  company_name: 'company_name' as const,
  contribution_amount: 'contribution_amount' as const,
  customer_id: 'customer_id' as const,
  customer_name: 'customer_name' as const,
  id: 'id' as const,
  mapped_amount: 'mapped_amount' as const,
  scheme_count: 'scheme_count' as const,
  scheme_sku_count: 'scheme_sku_count' as const,
  total_invoice: 'total_invoice' as const,
  total_invoice_amount: 'total_invoice_amount' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumTurnoverInvoiceLineValidationStatusConstraint = {
  turnover_invoice_line_validation_status_pkey:
    'turnover_invoice_line_validation_status_pkey' as const,
};

export const enumTurnoverInvoiceLineValidationStatusEnum = {
  HSN_NOT_FOUND: 'HSN_NOT_FOUND' as const,
  LINE_TOTAL_NOT_FOUND: 'LINE_TOTAL_NOT_FOUND' as const,
  QUANTITY_NOT_FOUND: 'QUANTITY_NOT_FOUND' as const,
  UNIT_NOT_FOUND: 'UNIT_NOT_FOUND' as const,
  UNIT_PRICE_NOT_FOUND: 'UNIT_PRICE_NOT_FOUND' as const,
};

export const enumTurnoverInvoiceLineValidationStatusSelectColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverInvoiceLineValidationStatusUpdateColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverInvoiceValidationStatusConstraint = {
  validation_status_pkey: 'validation_status_pkey' as const,
};

export const enumTurnoverInvoiceValidationStatusEnum = {
  BUYER_NOT_FOUND: 'BUYER_NOT_FOUND' as const,
  DISTRIBUTOR_NOT_FOUND: 'DISTRIBUTOR_NOT_FOUND' as const,
  DUPLICATE_INVOICE: 'DUPLICATE_INVOICE' as const,
  INCOMPLETE_DATA: 'INCOMPLETE_DATA' as const,
  PARSING_FAILED: 'PARSING_FAILED' as const,
  PARTIALLY_MAPPED: 'PARTIALLY_MAPPED' as const,
  PARTIALLY_UPLOADED: 'PARTIALLY_UPLOADED' as const,
  SUCCESSFUL: 'SUCCESSFUL' as const,
  UNMAPPED_PRODUCT: 'UNMAPPED_PRODUCT' as const,
};

export const enumTurnoverInvoiceValidationStatusSelectColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverInvoiceValidationStatusUpdateColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverSchemeActionsConstraint = {
  turnover_scheme_actions_pkey: 'turnover_scheme_actions_pkey' as const,
};

export const enumTurnoverSchemeActionsSelectColumn = {
  contribution: 'contribution' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  points: 'points' as const,
  quantity: 'quantity' as const,
  quantity_multiplier: 'quantity_multiplier' as const,
  rule: 'rule' as const,
  scheme_id: 'scheme_id' as const,
  type: 'type' as const,
  updated_at: 'updated_at' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverSchemeActionsUpdateColumn = {
  contribution: 'contribution' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  points: 'points' as const,
  quantity: 'quantity' as const,
  quantity_multiplier: 'quantity_multiplier' as const,
  rule: 'rule' as const,
  scheme_id: 'scheme_id' as const,
  type: 'type' as const,
  updated_at: 'updated_at' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverSchemeConstraint = {
  turnover_scheme_pkey: 'turnover_scheme_pkey' as const,
  turnover_scheme_workspace_code_key:
    'turnover_scheme_workspace_code_key' as const,
};

export const enumTurnoverSchemeSelectColumn = {
  code: 'code' as const,
  created_at: 'created_at' as const,
  description: 'description' as const,
  end_date: 'end_date' as const,
  fileName: 'fileName' as const,
  id: 'id' as const,
  is_disabled: 'is_disabled' as const,
  name: 'name' as const,
  scheme_rule: 'scheme_rule' as const,
  sort_order: 'sort_order' as const,
  start_date: 'start_date' as const,
  type: 'type' as const,
  updated_at: 'updated_at' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverSchemeSlabsConstraint = {
  turnover_scheme_slabs_pkey: 'turnover_scheme_slabs_pkey' as const,
};

export const enumTurnoverSchemeSlabsSelectColumn = {
  contribution: 'contribution' as const,
  emoji: 'emoji' as const,
  id: 'id' as const,
  rewards: 'rewards' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverSchemeSlabsUpdateColumn = {
  contribution: 'contribution' as const,
  emoji: 'emoji' as const,
  id: 'id' as const,
  rewards: 'rewards' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverSchemeTypeConstraint = {
  turnover_scheme_type_pkey: 'turnover_scheme_type_pkey' as const,
};

export const enumTurnoverSchemeTypeEnum = {
  POINTS: 'POINTS' as const,
  VALUE: 'VALUE' as const,
};

export const enumTurnoverSchemeTypeSelectColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverSchemeTypeUpdateColumn = {
  comment: 'comment' as const,
  value: 'value' as const,
};

export const enumTurnoverSchemeUpdateColumn = {
  code: 'code' as const,
  created_at: 'created_at' as const,
  description: 'description' as const,
  end_date: 'end_date' as const,
  fileName: 'fileName' as const,
  id: 'id' as const,
  is_disabled: 'is_disabled' as const,
  name: 'name' as const,
  scheme_rule: 'scheme_rule' as const,
  sort_order: 'sort_order' as const,
  start_date: 'start_date' as const,
  type: 'type' as const,
  updated_at: 'updated_at' as const,
  workspace_id: 'workspace_id' as const,
};

export const enumTurnoverinvoiceConstraint = {
  turnoverinvoice_pkey: 'turnoverinvoice_pkey' as const,
};

export const enumTurnoverinvoiceDetailsConstraint = {
  turnoverinvoice_details_invoice_id_key:
    'turnoverinvoice_details_invoice_id_key' as const,
  turnoverinvoice_details_pkey: 'turnoverinvoice_details_pkey' as const,
};

export const enumTurnoverinvoiceDetailsSelectColumn = {
  ack_date: 'ack_date' as const,
  ack_no: 'ack_no' as const,
  bank_details: 'bank_details' as const,
  buyerdetails: 'buyerdetails' as const,
  company_name: 'company_name' as const,
  created_at: 'created_at' as const,
  dispatch_date: 'dispatch_date' as const,
  dispatch_details: 'dispatch_details' as const,
  distributordetails: 'distributordetails' as const,
  eWayBillNo: 'eWayBillNo' as const,
  id: 'id' as const,
  invoice_id: 'invoice_id' as const,
  irn_number: 'irn_number' as const,
  reverse_charge: 'reverse_charge' as const,
  shipping_address: 'shipping_address' as const,
  transporter: 'transporter' as const,
  updated_at: 'updated_at' as const,
  vehicleNo: 'vehicleNo' as const,
};

export const enumTurnoverinvoiceDetailsUpdateColumn = {
  ack_date: 'ack_date' as const,
  ack_no: 'ack_no' as const,
  bank_details: 'bank_details' as const,
  buyerdetails: 'buyerdetails' as const,
  company_name: 'company_name' as const,
  created_at: 'created_at' as const,
  dispatch_date: 'dispatch_date' as const,
  dispatch_details: 'dispatch_details' as const,
  distributordetails: 'distributordetails' as const,
  eWayBillNo: 'eWayBillNo' as const,
  id: 'id' as const,
  invoice_id: 'invoice_id' as const,
  irn_number: 'irn_number' as const,
  reverse_charge: 'reverse_charge' as const,
  shipping_address: 'shipping_address' as const,
  transporter: 'transporter' as const,
  updated_at: 'updated_at' as const,
  vehicleNo: 'vehicleNo' as const,
};

export const enumTurnoverinvoiceHistoryConstraint = {
  turnoverinvoice_history_pkey: 'turnoverinvoice_history_pkey' as const,
};

export const enumTurnoverinvoiceHistorySelectColumn = {
  action: 'action' as const,
  changed_by: 'changed_by' as const,
  changed_by_type: 'changed_by_type' as const,
  changed_fields: 'changed_fields' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  invoiceid: 'invoiceid' as const,
  new_data: 'new_data' as const,
  old_data: 'old_data' as const,
};

export const enumTurnoverinvoiceHistoryUpdateColumn = {
  action: 'action' as const,
  changed_by: 'changed_by' as const,
  changed_by_type: 'changed_by_type' as const,
  changed_fields: 'changed_fields' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  invoiceid: 'invoiceid' as const,
  new_data: 'new_data' as const,
  old_data: 'old_data' as const,
};

export const enumTurnoverinvoiceLineConstraint = {
  turnoverinvoice_line_pkey: 'turnoverinvoice_line_pkey' as const,
};

export const enumTurnoverinvoiceLineSelectColumn = {
  cgst: 'cgst' as const,
  cgst_percentage: 'cgst_percentage' as const,
  contribution: 'contribution' as const,
  created_at: 'created_at' as const,
  cumulative_discount: 'cumulative_discount' as const,
  discount: 'discount' as const,
  discount_amount: 'discount_amount' as const,
  gst_amount: 'gst_amount' as const,
  gst_percentage: 'gst_percentage' as const,
  header_discount_amount: 'header_discount_amount' as const,
  header_discount_percentage: 'header_discount_percentage' as const,
  hsn_code: 'hsn_code' as const,
  id: 'id' as const,
  igst: 'igst' as const,
  igst_percentage: 'igst_percentage' as const,
  invoice_id: 'invoice_id' as const,
  issues: 'issues' as const,
  lastUpdatedBy: 'lastUpdatedBy' as const,
  mapped_product_name: 'mapped_product_name' as const,
  product_name: 'product_name' as const,
  product_variant_id: 'product_variant_id' as const,
  quantity: 'quantity' as const,
  remark: 'remark' as const,
  scheme_id: 'scheme_id' as const,
  secondary_discount: 'secondary_discount' as const,
  serial_no: 'serial_no' as const,
  sgst: 'sgst' as const,
  sgst_percentage: 'sgst_percentage' as const,
  sku_code: 'sku_code' as const,
  status: 'status' as const,
  taxable_value: 'taxable_value' as const,
  total_amount: 'total_amount' as const,
  total_amount_with_tax: 'total_amount_with_tax' as const,
  unit_price: 'unit_price' as const,
  unit_price_with_tax: 'unit_price_with_tax' as const,
  uom: 'uom' as const,
  updated_at: 'updated_at' as const,
};

export const enumTurnoverinvoiceLineUpdateColumn = {
  cgst: 'cgst' as const,
  cgst_percentage: 'cgst_percentage' as const,
  contribution: 'contribution' as const,
  created_at: 'created_at' as const,
  cumulative_discount: 'cumulative_discount' as const,
  discount: 'discount' as const,
  discount_amount: 'discount_amount' as const,
  gst_amount: 'gst_amount' as const,
  gst_percentage: 'gst_percentage' as const,
  header_discount_amount: 'header_discount_amount' as const,
  header_discount_percentage: 'header_discount_percentage' as const,
  hsn_code: 'hsn_code' as const,
  id: 'id' as const,
  igst: 'igst' as const,
  igst_percentage: 'igst_percentage' as const,
  invoice_id: 'invoice_id' as const,
  issues: 'issues' as const,
  lastUpdatedBy: 'lastUpdatedBy' as const,
  mapped_product_name: 'mapped_product_name' as const,
  product_name: 'product_name' as const,
  product_variant_id: 'product_variant_id' as const,
  quantity: 'quantity' as const,
  remark: 'remark' as const,
  scheme_id: 'scheme_id' as const,
  secondary_discount: 'secondary_discount' as const,
  serial_no: 'serial_no' as const,
  sgst: 'sgst' as const,
  sgst_percentage: 'sgst_percentage' as const,
  sku_code: 'sku_code' as const,
  status: 'status' as const,
  taxable_value: 'taxable_value' as const,
  total_amount: 'total_amount' as const,
  total_amount_with_tax: 'total_amount_with_tax' as const,
  unit_price: 'unit_price' as const,
  unit_price_with_tax: 'unit_price_with_tax' as const,
  uom: 'uom' as const,
  updated_at: 'updated_at' as const,
};

export const enumTurnoverinvoiceSelectColumn = {
  approved_rejected_by: 'approved_rejected_by' as const,
  approved_rejected_by_name: 'approved_rejected_by_name' as const,
  approved_rejected_date: 'approved_rejected_date' as const,
  buyername: 'buyername' as const,
  cess: 'cess' as const,
  cfa_id: 'cfa_id' as const,
  cgst: 'cgst' as const,
  created_at: 'created_at' as const,
  cumulative_discount: 'cumulative_discount' as const,
  customerId: 'customerId' as const,
  discount: 'discount' as const,
  discount_amount: 'discount_amount' as const,
  evaluate_status: 'evaluate_status' as const,
  freight_charges: 'freight_charges' as const,
  gst_amount: 'gst_amount' as const,
  gst_percentage: 'gst_percentage' as const,
  id: 'id' as const,
  igst: 'igst' as const,
  invoice_amount: 'invoice_amount' as const,
  invoice_date: 'invoice_date' as const,
  invoice_file: 'invoice_file' as const,
  invoice_number: 'invoice_number' as const,
  issues: 'issues' as const,
  lastUpdatedBy: 'lastUpdatedBy' as const,
  remark: 'remark' as const,
  roundOff: 'roundOff' as const,
  secondary_discount: 'secondary_discount' as const,
  sellername: 'sellername' as const,
  sgst: 'sgst' as const,
  status: 'status' as const,
  submittedby: 'submittedby' as const,
  tax_amount_in_words: 'tax_amount_in_words' as const,
  taxableValue: 'taxableValue' as const,
  total_amount_in_words: 'total_amount_in_words' as const,
  total_quantity: 'total_quantity' as const,
  updated_at: 'updated_at' as const,
  validationStatus: 'validationStatus' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumTurnoverinvoiceUpdateColumn = {
  approved_rejected_by: 'approved_rejected_by' as const,
  approved_rejected_by_name: 'approved_rejected_by_name' as const,
  approved_rejected_date: 'approved_rejected_date' as const,
  buyername: 'buyername' as const,
  cess: 'cess' as const,
  cfa_id: 'cfa_id' as const,
  cgst: 'cgst' as const,
  created_at: 'created_at' as const,
  cumulative_discount: 'cumulative_discount' as const,
  customerId: 'customerId' as const,
  discount: 'discount' as const,
  discount_amount: 'discount_amount' as const,
  evaluate_status: 'evaluate_status' as const,
  freight_charges: 'freight_charges' as const,
  gst_amount: 'gst_amount' as const,
  gst_percentage: 'gst_percentage' as const,
  id: 'id' as const,
  igst: 'igst' as const,
  invoice_amount: 'invoice_amount' as const,
  invoice_date: 'invoice_date' as const,
  invoice_file: 'invoice_file' as const,
  invoice_number: 'invoice_number' as const,
  issues: 'issues' as const,
  lastUpdatedBy: 'lastUpdatedBy' as const,
  remark: 'remark' as const,
  roundOff: 'roundOff' as const,
  secondary_discount: 'secondary_discount' as const,
  sellername: 'sellername' as const,
  sgst: 'sgst' as const,
  status: 'status' as const,
  submittedby: 'submittedby' as const,
  tax_amount_in_words: 'tax_amount_in_words' as const,
  taxableValue: 'taxableValue' as const,
  total_amount_in_words: 'total_amount_in_words' as const,
  total_quantity: 'total_quantity' as const,
  updated_at: 'updated_at' as const,
  validationStatus: 'validationStatus' as const,
  workspaceId: 'workspaceId' as const,
};

export const enumTurnoverlineHistoryConstraint = {
  turnoverline_history_pkey: 'turnoverline_history_pkey' as const,
};

export const enumTurnoverlineHistorySelectColumn = {
  action: 'action' as const,
  changed_by: 'changed_by' as const,
  changed_by_type: 'changed_by_type' as const,
  changed_fields: 'changed_fields' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  invoiceid: 'invoiceid' as const,
  new_data: 'new_data' as const,
  old_data: 'old_data' as const,
};

export const enumTurnoverlineHistoryUpdateColumn = {
  action: 'action' as const,
  changed_by: 'changed_by' as const,
  changed_by_type: 'changed_by_type' as const,
  changed_fields: 'changed_fields' as const,
  created_at: 'created_at' as const,
  id: 'id' as const,
  invoiceid: 'invoiceid' as const,
  new_data: 'new_data' as const,
  old_data: 'old_data' as const,
};
