export interface ApiRest{
    id: number;
    name: string;
    baseUrl: string;
    loginUrl: string;
    messageUrl: string;
    token?: string;
}