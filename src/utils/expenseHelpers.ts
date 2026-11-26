import { categories } from "../types/expense";
import type { BudgetStatus,Category,Expense } from  "../types/expense";


export function formatCurrency(amount:number): string{
    return new Intl.NumberFormat("en-PK",{
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0,
        
    }).format(amount);
}

export function formatDate(isoDate: string): string{
    return new Date(isoDate). toLocaleString("en-GB",{
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    });
}

export function getTotal(expenses: Expense[]): number{
    return expenses.reduce((total, expense) => total + expense.amount, 0);
}

export function getToday(): string{
    return new Date().toLocaleDateString("en-CA");
}


export interface CategoryTotal{
    category: Category;
    total: number;
}

export function getCategoryTotals(expense:Expense[]): CategoryTotal[]{
    return categories
        .map((category)=>({
            category,
            total:expense
                .filter((expense)=> expense.category===category)
                .reduce((sum, expense)=>sum+expense.amount, 0),
        }))
        .filter((item)=>item.total>0)
        .sort((a,b)=>b.total-a.total);
}


export const WARNING_THRESHOLD= 0.8;
export function getBudgetStatus(spent:number,budget:number): BudgetStatus{
    if(budget<=0) return "none";
    const ratio=spent/budget;
    if (ratio>1) return"over";
    if (ratio>=WARNING_THRESHOLD) return "warning";
    return "ok";
}


// Keeps the expenses whose title or category contains the search text.
export function filterExpenses(expenses: Expense[], query: string): Expense[] {
  const search = query.trim().toLowerCase(); // ignore spaces and letter case
  console.log("filterExpenses ran, search =", JSON.stringify(search)); // TEMPORARY probe
  if (search === "") return expenses; // no search: keep everything
  return expenses.filter(
    (expense) =>
      expense.title.toLowerCase().includes(search) || expense.category.toLowerCase().includes(search)
  );
}