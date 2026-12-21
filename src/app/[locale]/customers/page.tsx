
"use client";

import {useState} from "react";

import {useCustomers} from "@/features/customers/hooks/useCustomers";
import {CustomerList} from "@/features/customers/components/CustomerList";
import {CustomerFormModal} from "@/features/customers/components/CustomerFormModal";

import type {CreateCustomerInput, Customer,} from "@/features/customers/types/customer";

export default function CustomersPage() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const {
        customers,
        isLoaded,
        addCustomer,
        updateCustomer,
        deleteCustomer,
    } = useCustomers();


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

        deleteCustomer(customer.id);
    }

    function handleSaveCustomer(input: CreateCustomerInput) {
        if (selectedCustomer) {
            updateCustomer(selectedCustomer.id, input);
        } else {
            addCustomer(input);
        }

        handleCloseModal();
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

            {isLoaded ? (
                <CustomerList
                    customers={customers}
                    onEdit={handleEditCustomer}
                    onDelete={handleDeleteCustomer}
                />
            ) : (
                <p>Carregando clientes...</p>
            )}

            <CustomerFormModal
                isOpen={isModalOpen}
                customer={selectedCustomer}
                onClose={handleCloseModal}
                onSave={handleSaveCustomer}
            />
        </main>
    );
}
