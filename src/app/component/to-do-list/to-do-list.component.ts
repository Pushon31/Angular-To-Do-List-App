import { Component } from '@angular/core';
import { empty, EMPTY } from 'rxjs';

@Component({
  selector: 'app-to-do-list',
  templateUrl: './to-do-list.component.html',
  styleUrls: ['./to-do-list.component.scss']
})
export class ToDoListComponent {

  task = "";
  taskList : {id:number,task:string} [] =[]

  addTask(){
    this.taskList.push ({id:this.taskList.length+1,task:this.task})
    this.task= ""
    console.log(this.taskList);
    
  }
  deleteTask(taskId : number){
    this.taskList=this.taskList.filter((item)=>item.id!=taskId)
    
  }

}
