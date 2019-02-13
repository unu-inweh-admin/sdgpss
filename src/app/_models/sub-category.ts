import {QuestionCategory} from "./question-category";

export class SubCategory {
    id:number;
    name: string;
    question_category: QuestionCategory[];
    order?:number;
}
