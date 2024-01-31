"use client"

interface checkboxProps{
    title: string;
    amount: number;
}

export default function CheckedBox({title, amount}: checkboxProps) {
    return(
        <div className=" grid grid-cols-2">
            <div className=" inline-flex items-center gap-3">
                <input type="checkbox" name="" className=" "/>
                <span>{title}</span>  
            </div>
            <div className=" justify-self-end">
                <span>{amount}</span>
            </div>
        </div>
        
    );
}