
"use client";

import { useState } from "react";

import { mockCustomers } from "@/features/customers/data/customers";
import { CustomerList } from "@/features/customers/components/CustomerList";
import { CustomerFormModal } from "@/features/customers/components/CustomerFormModal";

import type {
    Customer,
    CreateCustomerInput,
} from "@/features/customers/types/customer";

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] =
        useState<Customer | null>(null);

    function handleNewCustomer() {
        setSelectedCustomer(null);
        setIsModalOpen(true);
    }

    function handleEditCustomer(customer: Customer) {
        setSelectedCustomer(customer);
        setIsModalOpen(true);
    }

    function handleDeleteCustomer(customer: Customer) {
        const confirmed = window.confirm(
            `Deseja realmente excluir o cliente ${
                customer.type === "individual"
                    ? customer.name
                    : customer.companyName
            }?`
        );

        if (!confirmed) {
            return;
        }

        setCustomers((current) =>
            current.filter((item) => item.id !== customer.id)
        );
    }

    function handleSaveCustomer(input: CreateCustomerInput) {
        const now = new Date().toISOString();

        if (selectedCustomer) {
            setCustomers((current) =>
                current.map((customer) =>
                    customer.id === selectedCustomer.id
                        ? {
                            ...input,
                            id: selectedCustomer.id,
                            organizationId: selectedCustomer.organizationId,
                            createdAt: selectedCustomer.createdAt,
                            updatedAt: now,
                        } as Customer
                        : customer
                )
            );
        } else {
            const newCustomer: Customer = {
                ...input,
                id: crypto.randomUUID(),
                organizationId: "org-001",
                createdAt: now,
                updatedAt: now,
            };

            setCustomers((current) => [...current, newCustomer]);
        }
    }

    function handleCloseModal() {
        setIsModalOpen(false);
        setSelectedCustomer(null);
    }

    return (
        <main className="dashboard-content">
            <section className="page-heading">
                <div>
                    <h1>Clientes</h1>
                    <p>Gerencie os clientes da sua organização.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={handleNewCustomer}
                >
                    + Novo cliente
                </button>
            </section>

            <CustomerList
                customers={customers}
                onEdit={handleEditCustomer}
                onDelete={handleDeleteCustomer}
            />

            <CustomerFormModal
                isOpen={isModalOpen}
                customer={selectedCustomer}
                onClose={handleCloseModal}
                onSave={handleSaveCustomer}
            />
        </main>
    );
}
