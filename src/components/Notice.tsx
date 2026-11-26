interface NoticeProps{
    text:string;
    onDismiss: ()=>void;
}

function Notice({text, onDismiss}:NoticeProps){
    return(
        <div
        role ="status"
        className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-900"
        >
            <span>{text}</span>
            <button onClick={onDismiss} className="rounded px-2 py-1 text-xs font-semibold hover:bg-emerald-100">
                Dismiss
            </button>
        </div>
    );

}
export default Notice;
