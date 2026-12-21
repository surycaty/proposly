
"use client";

import { useMemo, useState } from "react";
import type { Customer } from "../types/customer";
import { CustomerSearch } from "./CustomerSearch";

interface CustomerListProps {
    customers: Customer[];
    onEdit: (customer: Customer) => void;
    onDelete: (customer: Customer) => void;
}

export function CustomerList({
                                 customers,
                                 onEdit,
                                 onDelete,
                             }: CustomerListProps) {

    const [search, setSearch] = useState("");

    const filteredCustomers = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) return customers;

        return customers.filter((customer) => {
            const name =
                customer.type === "individual"
                    ? customer.name
                    : customer.companyName;

            return [
                name,
                customer.email,
                customer.phone,
                customer.taxId,
                customer.type === "business"
                    ? customer.contactName
                    : undefined,
            ]
                .filter(Boolean)
                .some((value) =>
                    value!.toLowerCase().includes(term)
                );
        });
    }, [customers, search]);

    return (
        <section className="customer-section">
            <div className="customer-toolbar">
                <CustomerSearch
                    value={search}
                    onChange={setSearch}
                />

                <span className="customer-count">
          {filteredCustomers.length} clientes
        </span>
            </div>

            <div className="customer-table-wrapper">
                <table className="customer-table">
                    <thead>
                    <tr>
                        <th>Nome / Empresa</th>
                        <th>Tipo</th>
                        <th>E-mail</th>
                        <th>Telefone</th>
                        <th>Identificação fiscal</th>
                        <th>Ações</th>
                    </tr>
                    </thead>

                    <tbody>
                    {filteredCustomers.map((customer) => {
                        const isIndividual = customer.type === "individual";

                        const name = isIndividual
                            ? customer.name
                            : customer.companyName;

                        return (
                            <tr key={customer.id}>
                                <td>
                                    <strong>{name}</strong>

                                    {!isIndividual && customer.contactName && (
                                        <small>{customer.contactName}</small>
                                    )}
                                </td>

                                <td>
                                    <span
                                        className={`customer-type ${
                                            isIndividual ? "individual" : "business"
                                        }`}
                                    >
                                      {isIndividual ? "Pessoa física" : "Pessoa jurídica"}
                                    </span>
                                </td>

                                <td>{customer.email}</td>
                                <td>{customer.phone || "—"}</td>

                                <td>
                                    {customer.taxIdType
                                        ? `${customer.taxIdType}: ${customer.taxId}`
                                        : "—"}
                                </td>
                                <td>
                                    <div className="customer-actions">
                                        <button
                                            type="button"
                                            className="text-button"
                                            onClick={() => onEdit(customer)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            className="text-button danger-button"
                                            onClick={() => onDelete(customer)}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}

                    {filteredCustomers.length === 0 && (
                        <tr>
                            <td colSpan={5} className="empty-state">
                                Nenhum cliente encontrado.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
