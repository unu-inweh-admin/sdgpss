import {SubCategory} from "./sub-category";


export class Category {
    id:number;
    name: string;
    sub_category: SubCategory[];
    order: number;
}
