import {QuestionType} from "./q-type";

export class QuestionCategoryType {
    name: string;
    span: number;
    order: number;
    question_type: QuestionType[];
    average: boolean;
    positive_response_percent:boolean;
    category_group:string;
}
