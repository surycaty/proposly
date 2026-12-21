
import type {
    IndividualCustomer,
    BusinessCustomer,
} from "@/features/customers/types/customer";

const individual: IndividualCustomer = {
    id: "customer-001",
    organizationId: "org-001",
    type: "individual",
    name: "João Silva",
    email: "joao@email.com",
    phone: "+55 11 99999-9999",
    taxId: "12345678900",
    taxIdType: "CPF",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
};

const business: BusinessCustomer = {
    id: "customer-002",
    organizationId: "org-001",
    type: "business",
    companyName: "Tech Solutions Ltda.",
    contactName: "Maria Oliveira",
    email: "contato@techsolutions.com",
    taxId: "12345678000199",
    taxIdType: "CNPJ",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
};
