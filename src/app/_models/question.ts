export class Question {
    id: number;
    question_text: string;
    question_type_name: string;
    question_grp: number;
    question_options: string;
    option1: string;
    option2: string;
    option3: string;
    option4: string;
    team: number;
    default_option?: number;
    default_value?: string;
}

