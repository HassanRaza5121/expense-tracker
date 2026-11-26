export function readJSON(key:string):unknown{
    try{
        const raw = localStorage.getItem(key);
        return raw=== null? null : JSON.parse(raw);

    }catch{
        return null;
    }
}

export function writeJSON(key:string, value:unknown): void{
    try{
        localStorage.setItem(key, JSON.stringify(value));
    } catch{
        // The data is simply not saved. The app keeps working in memory.
    }
}