export class ApiError extends Error {

    public success:boolean;
    public message: string;
    public data:any

    constructor(message:string,success = false){
        super(message) // to access method of parent class [Error]
        this.success = success
        this.message = message
        this.data = null
    }
}