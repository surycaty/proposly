
from app.schemas.customer import CustomerResponse


class CustomerRepository:
    def __init__(self):
        self._customers: dict[str, CustomerResponse] = {}

    def get_all(self) -> list[CustomerResponse]:
        return list(self._customers.values())

    def get_by_id(self, customer_id: str) -> CustomerResponse | None:
        return self._customers.get(customer_id)

    def save(self, customer: CustomerResponse) -> CustomerResponse:
        self._customers[customer.id] = customer
        return customer

    def delete(self, customer_id: str) -> bool:
        if customer_id not in self._customers:
            return False

        del self._customers[customer_id]
        return True


customer_repository = CustomerRepository()
