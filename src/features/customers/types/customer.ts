
/**
 * Defines the supported customer types.
 */
export type CustomerType = "individual" | "business";

/**
 * Customer address information.
 */
export interface CustomerAddress {
    street?: string;
    number?: string;
    complement?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
}

/**
 * Common customer information.
 */
interface CustomerBase {
    id: string;
    organizationId: string;

    email: string;
    phone?: string;

    taxId?: string;
    taxIdType?: string;

    address?: CustomerAddress;

    createdAt: string;
    updatedAt: string;
}

/**
 * Individual customer.
 */
export interface IndividualCustomer extends CustomerBase {
    type: "individual";
    name: string;
}

/**
 * Business customer.
 */
export interface BusinessCustomer extends CustomerBase {
    type: "business";
    companyName: string;
    contactName?: string;
}

/**
 * Customer entity.
 */
export type Customer =
    | IndividualCustomer
    | BusinessCustomer;

/**
 * Data required to create an individual customer.
 */
export type CreateIndividualCustomerInput = Omit<
    IndividualCustomer,
    "id" | "organizationId" | "createdAt" | "updatedAt"
>;

/**
 * Data required to create a business customer.
 */
export type CreateBusinessCustomerInput = Omit<
    BusinessCustomer,
    "id" | "organizationId" | "createdAt" | "updatedAt"
>;

/**
 * Data required to create any customer.
 */
export type CreateCustomerInput =
    | CreateIndividualCustomerInput
    | CreateBusinessCustomerInput;

/**
 * Data accepted when updating a customer.
 */
export type UpdateCustomerInput = Partial<CreateCustomerInput>;
