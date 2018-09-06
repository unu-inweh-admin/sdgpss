import {Question} from "./question";


export class QuestionCategory {
    id:number;
    name: string;
    question_type: string;
    option1: string;
    option2: string;
    option3: string;
    option4: string;
    option5: string;
    question: Question[];
    default_option?: number;
    default_value?: string;
}
