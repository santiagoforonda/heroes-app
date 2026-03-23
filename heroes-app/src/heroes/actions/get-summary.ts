import { heroApi } from "../api/hero-api"
import type { SummaryInformation } from "../types/summary-information";


export const getSummary =async():Promise<SummaryInformation>=>{
    const {data} = await heroApi.get<SummaryInformation>("/summary");

    return data;
}