export interface ApiResponse<T = any> {
    responseCode: number;
    responseMessage: string;
    errorMessage?: string;
    data?: T;
}