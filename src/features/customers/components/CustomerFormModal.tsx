
"use client";

import { useEffect, useState } from "react";
import type {
    CreateCustomerInput,
    Customer,
    CustomerType,
} from "../types/customer";

interface CustomerFormModalProps {
    isOpen: boolean;
    customer?: Customer | null;
    onClose: () => void;
    onSave: (customer: CreateCustomerInput) => void;
}

export function CustomerFormModal({
                                      isOpen,
                                      customer,
                                      onClose,
                                      onSave,
                                  }: CustomerFormModalProps) {
    const [type, setType] = useState<CustomerType>("individual");
    const [name, setName] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [contactName, setContactName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        if (customer?.type === "individual") {
            setType("individual");
            setName(customer.name);
            setCompanyName("");
            setContactName("");
            setEmail(customer.email);
            setPhone(customer.phone ?? "");
        } else if (customer?.type === "business") {
            setType("business");
            setName("");
            setCompanyName(customer.companyName);
            setContactName(customer.contactName ?? "");
            setEmail(customer.email);
            setPhone(customer.phone ?? "");
        } else {
            handleReset();
        }
    }, [isOpen, customer]);

    function handleReset() {
        setType("individual");
        setName("");
        setCompanyName("");
        setContactName("");
        setEmail("");
        setPhone("");
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (type === "individual") {
            onSave({
                type: "individual",
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim() || undefined,
            });
        } else {
            onSave({
                type: "business",
                companyName: companyName.trim(),
                contactName: contactName.trim() || undefined,
                email: email.trim(),
                phone: phone.trim() || undefined,
            });
        }

        onClose();
    }

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="customer-modal">
                <div className="modal-header">
                    <h2>
                        {customer ? "Editar cliente" : "Novo cliente"}
                    </h2>

                    <button type="button" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Tipo de cliente</label>

                        <select
                            value={type}
                            onChange={(event) =>
                                setType(event.target.value as CustomerType)
                            }
                        >
                            <option value="individual">Pessoa física</option>
                            <option value="business">Pessoa jurídica</option>
                        </select>
                    </div>

                    {type === "individual" ? (
                        <div className="form-group">
                            <label>Nome completo</label>
                            <input
                                required
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Nome do cliente"
                            />
                        </div>
                    ) : (
                        <>
                            <div className="form-group">
                                <label>Razão social</label>
                                <input
                                    required
                                    value={companyName}
                                    onChange={(event) =>
                                        setCompanyName(event.target.value)
                                    }
                                    placeholder="Nome da empresa"
                                />
                            </div>

                            <div className="form-group">
                                <label>Nome do contato</label>
                                <input
                                    value={contactName}
                                    onChange={(event) =>
                                        setContactName(event.target.value)
                                    }
                                    placeholder="Responsável pelo contato"
                                />
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label>E-mail</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="email@exemplo.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>Telefone</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="+55 11 99999-9999"
                        />
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            onClick={onClose}
                            className="secondary-button"
                        >
                            Cancelar
                        </button>

                        <button type="submit" className="primary-button">
                            {customer ? "Salvar alterações" : "Salvar cliente"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
