import { Injectable } from "@angular/core";
import { IRes, Istudent } from "../module/std";
import { Observable, of, Subject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class Studentservice {

  stdArr: Array<Istudent> = [
    {
      fname: 'jhon',
      lname: 'doe',
      email: "hdnjf@gmail.com",
      contact: 9876543210,
      isActive: false,
      stdId: '123'
    },
    {
      fname: 'may',
      lname: 'doe',
      email: "may@gmail.com",
      contact: 9876543211,
      isActive: false,
      stdId: '124'
    },
    {
      fname: 'jack',
      lname: 'doe',
      email: "jack@gmail.com",
      contact: 9876543212,
      isActive: true,
      stdId: '125'
    },
    {
      fname: 'rack',
      lname: 'doe',
      email: "rack@gmail.com",
      contact: 9876543213,
      isActive: false,
      stdId: '126'
    }
  ];

  editStdSub$: Subject<Istudent> = new Subject<Istudent>();

  editStdObs$: Observable<Istudent> = this.editStdSub$.asObservable();

  constructor() { }

  emitEditStd(std: Istudent) {
    this.editStdSub$.next(std);
  }

  fetchStudent(): Observable<Istudent[]> {
    return of(this.stdArr);
  }

  createStudent(student: Istudent): Observable<IRes<Istudent>> {
    this.stdArr.push(student);

    return of({
      msg: `The student with id ${student.stdId} added successfullay..!!!`,
      data: student
    });
  }

  updateStd(updatedStd: Istudent): Observable<IRes<Istudent>> {
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId);

    this.stdArr[GET_INDEX] = updatedStd;

    return of({
      msg: `The student with id ${updatedStd.stdId} is updated successfully !!!`,
      data: updatedStd
    });
  }

  removeStd(id: string): Observable<IRes<Istudent>> {
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);

    let removeStd = this.stdArr.splice(GET_INDEX, 1);

    return of({
      msg: `The student with Id ${id} remove successfully`,
      data: removeStd[0]
    });
  }
}