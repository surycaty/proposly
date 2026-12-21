"use client";

import { useEffect, useState } from "react";
import type {
    Customer,
    CreateCustomerInput,
} from "../types/customer";
import { customerRepository } from "../data/customerRepository";

export function useCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const storedCustomers = customerRepository.getAll();

        setCustomers(storedCustomers);
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isLoaded) return;

        customerRepository.saveAll(customers);
    }, [customers, isLoaded]);

    function addCustomer(input: CreateCustomerInput) {
        const now = new Date().toISOString();

        const newCustomer: Customer = {
            ...input,
            id: crypto.randomUUID(),
            organizationId: "org-001",
            createdAt: now,
            updatedAt: now,
        };

        setCustomers((current) => [...current, newCustomer]);
    }

    function updateCustomer(
        customerId: string,
        input: CreateCustomerInput
    ) {
        setCustomers((current) =>
            current.map((customer) =>
                customer.id === customerId
                    ? {
                        ...customer,
                        ...input,
                        id: customer.id,
                        organizationId: customer.organizationId,
                        createdAt: customer.createdAt,
                        updatedAt: new Date().toISOString(),
                    } as Customer
                    : customer
            )
        );
    }

    function deleteCustomer(customerId: string) {
        setCustomers((current) =>
            current.filter((customer) => customer.id !== customerId)
        );
    }

    return {
        customers,
        isLoaded,
        addCustomer,
        updateCustomer,
        deleteCustomer,
    };
}