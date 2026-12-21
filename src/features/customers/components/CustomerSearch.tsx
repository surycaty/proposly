
"use client";

interface CustomerSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export function CustomerSearch({
                                   value,
                                   onChange,
                               }: CustomerSearchProps) {
    return (
        <div className="customer-search">
            <span>⌕</span>

            <input
                type="search"
                placeholder="Buscar por nome, empresa ou e-mail..."
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}
