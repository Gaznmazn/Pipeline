export interface Company {
  id: string;
  title: string;
  dateSearch: string;
  statusSearch: string;
}

export interface Orders {
  id: string;
  title: string;
  dateOrder: string;
  statusOrder: string;
  profit: number | string;
}
