export interface message {
    userId?: number,
    userName?: string,
    message: string,
    timestamp: string,
    isSeen? : boolean
}