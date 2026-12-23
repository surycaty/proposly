
from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field


class CustomerBase(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    email: str
    phone: str | None = None
    tax_id: str | None = Field(default=None, alias="taxId")
    tax_id_type: str | None = Field(default=None, alias="taxIdType")


class IndividualCustomerCreate(CustomerBase):
    type: Literal["individual"]
    name: str


class BusinessCustomerCreate(CustomerBase):
    type: Literal["business"]
    company_name: str = Field(alias="companyName")
    contact_name: str | None = Field(default=None, alias="contactName")


CustomerCreate = Annotated[
    IndividualCustomerCreate | BusinessCustomerCreate,
    Field(discriminator="type"),
]


class CustomerResponse(CustomerBase):
    id: str
    organization_id: str = Field(alias="organizationId")
    type: Literal["individual", "business"]
    name: str | None = None
    company_name: str | None = Field(default=None, alias="companyName")
    contact_name: str | None = Field(default=None, alias="contactName")
    created_at: datetime = Field(alias="createdAt")
    updated_at: datetime = Field(alias="updatedAt")


class IndividualCustomerUpdate(BaseModel):
    type: Literal["individual"]
    name: str
    email: str
    phone: str | None = None
    tax_id: str | None = Field(default=None, alias="taxId")
    tax_id_type: str | None = Field(default=None, alias="taxIdType")


class BusinessCustomerUpdate(BaseModel):
    type: Literal["business"]
    company_name: str = Field(alias="companyName")
    email: str
    phone: str | None = None
    contact_name: str | None = Field(default=None, alias="contactName")
    tax_id: str | None = Field(default=None, alias="taxId")
    tax_id_type: str | None = Field(default=None, alias="taxIdType")


CustomerUpdate = Annotated[
    IndividualCustomerUpdate | BusinessCustomerUpdate,
    Field(discriminator="type"),
]
