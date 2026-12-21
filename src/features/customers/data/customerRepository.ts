import type { Customer } from "../types/customer";
import { mockCustomers } from "./customers";

const STORAGE_KEY = "proposly:customers";

export const customerRepository = {
    getAll(): Customer[] {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (!stored) {
            return mockCustomers;
        }

        try {
            return JSON.parse(stored) as Customer[];
        } catch {
            return mockCustomers;
        }
    },

    saveAll(customers: Customer[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    },
};