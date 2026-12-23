
from datetime import datetime, timezone
from uuid import uuid4

from app.repositories.customer_repository import customer_repository
from app.schemas.customer import (
    CustomerCreate,
    CustomerResponse,
    CustomerUpdate,
)


class CustomerService:
    def get_all(self) -> list[CustomerResponse]:
        return customer_repository.get_all()

    def get_by_id(self, customer_id: str) -> CustomerResponse | None:
        return customer_repository.get_by_id(customer_id)

    def create(self, data: CustomerCreate) -> CustomerResponse:
        now = datetime.now(timezone.utc)

        customer_data = data.model_dump(by_alias=False)

        customer = CustomerResponse(
            **customer_data,
            id=str(uuid4()),
            organization_id="org-001",
            created_at=now,
            updated_at=now,
        )

        return customer_repository.save(customer)

    def update(
            self,
            customer_id: str,
            data: CustomerUpdate,
    ) -> CustomerResponse | None:
        existing_customer = customer_repository.get_by_id(customer_id)

        if existing_customer is None:
            return None

        customer_data = data.model_dump(by_alias=False)

        updated_customer = CustomerResponse(
            **customer_data,
            id=existing_customer.id,
            organization_id=existing_customer.organization_id,
            created_at=existing_customer.created_at,
            updated_at=datetime.now(timezone.utc),
        )

        return customer_repository.save(updated_customer)

    def delete(self, customer_id: str) -> bool:
        return customer_repository.delete(customer_id)


customer_service = CustomerService()
