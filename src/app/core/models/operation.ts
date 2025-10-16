import { Compte } from "./compte";

export interface Operation  {
    dateOperation: Date;
    id: number;
    compte: Compte;
    amount: number;
    numOperation: string
    type: any
}

