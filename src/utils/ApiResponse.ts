export class ApiResponse {
    public message: string;
    public success: boolean;
    public data: any;

    constructor(message:string,statusCode:number,data:any){
        this.message = message;
        this.success = statusCode < 400;
        this.data = data 
    }

}