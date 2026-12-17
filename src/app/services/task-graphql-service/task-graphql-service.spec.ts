import { TestBed } from '@angular/core/testing';
import { TaskGraphqlService } from './task-graphql-service';

describe('TaskGraphqlService', () => {
    let service: TaskGraphqlService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(TaskGraphqlService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
