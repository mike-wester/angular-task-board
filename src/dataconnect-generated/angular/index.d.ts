import { ListTasksData } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions} from '@angular/fire/data-connect';
import { CreateQueryResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

export type ListTasksOptions = () => Omit<CreateDataConnectQueryOptions<ListTasksData, undefined>, 'queryFn'>;
export function injectListTasks(options?: ListTasksOptions, injector?: Injector): CreateDataConnectQueryResult<ListTasksData, undefined>;
