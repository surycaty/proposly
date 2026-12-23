
from app.schemas.customer import CustomerResponse


class CustomerRepository:
    def __init__(self):
        self._customers: dict[str, CustomerResponse] = {}

    def get_all(self) -> list[CustomerResponse]:
        return list(self._customers.values())

    def save(self, customer: CustomerResponse) -> CustomerResponse:
        self._customers[customer.id] = customer
        return customer


customer_repository = CustomerRepository()
