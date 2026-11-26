export const categories  = [
    "Food",
    "Transport",
    "Bills",
    "Shopping",
    "Health",
    "Other",
] as const;

export type Category = (typeof categories)[number];
 
export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category;
    date: string;
}
export type NewExpense = Omit<Expense, "id">; // NewExpense is the same as Expense, but without the id property
// DAY 3 RECAP: a union type, like Filter in the todo app.
// "none" = no budget set, "ok" = comfortable, "warning" = 80% or more used, "over" = past 100%.
export type BudgetStatus = "none" | "ok" | "warning" | "over";


export interface NoticeData{
    id: string;
    text: string;
    
}
