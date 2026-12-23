
from datetime import datetime, timezone
from uuid import uuid4

from app.repositories.customer_repository import customer_repository
from app.schemas.customer import CustomerCreate, CustomerResponse


class CustomerService:
    def get_all(self) -> list[CustomerResponse]:
        return customer_repository.get_all()

    def create(self, data: CustomerCreate) -> CustomerResponse:
        now = datetime.now(timezone.utc)

        customer_data = data.model_dump(by_alias=False)

        customer = CustomerResponse(
            **customer_data,
            id=str(uuid4()),
            organizationId="org-001",
            createdAt=now,
            updatedAt=now,
        )

        return customer_repository.save(customer)


customer_service = CustomerService()
