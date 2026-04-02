import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FormSubmission {
    name: string;
    email: string;
    message: string;
}
export interface backendInterface {
    deleteSubmission(id: bigint): Promise<void>;
    getAdminPrincipal(): Promise<Principal>;
    getAllSubmissions(): Promise<Array<FormSubmission>>;
    getSiteContent(): Promise<Array<[string, string]>>;
    getSubmission(id: bigint): Promise<FormSubmission>;
    initOwner(): Promise<void>;
    isOwnerInitialized(): Promise<boolean>;
    setAdmin(newAdmin: Principal): Promise<void>;
    setSiteContent(key: string, value: string): Promise<void>;
    setSiteContentBatch(entries: Array<[string, string]>): Promise<void>;
    submitForm(name: string, email: string, message: string): Promise<void>;
}
