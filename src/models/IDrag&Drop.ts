export interface ITask{
  id : string,
  taskName : string,
  description: string,
  date:string;
  status:string;
}

export interface IColumns {
  [key: string]: {
    columnName: string;
    task: ITask[];
  };
}