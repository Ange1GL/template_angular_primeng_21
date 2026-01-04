import { BackendErrorDTO } from "./error-detail-list.dto";


export interface ResponseDTO<T = any> {
  responseMessage: string;
  data: T; 
  errorList: BackendErrorDTO[];
}