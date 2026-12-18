import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    href?: string;
};

export default function Button({ children, href = "#" }: ButtonProps) {
    return(
        <Link 
            href={href}
            className="
                inline-flex 
                justify-center 
                items-center 
                border 
                border-primary 
                rounded-full 
                mt-6 h-10 w-33 
                bg-white 
                text-primary 
                font-['Outfit'] 
                hover:bg-primary 
                hover:text-canvas">
              {children}
            </Link>
    );
}