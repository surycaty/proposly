
from fastapi import APIRouter, status

from app.schemas.customer import CustomerCreate, CustomerResponse
from app.services.customer_service import customer_service


router = APIRouter(
    prefix="/customers",
    tags=["Customers"],
)


@router.get(
    "",
    response_model=list[CustomerResponse],
)
def list_customers():
    return customer_service.get_all()


@router.post(
    "",
    response_model=CustomerResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_customer(customer: CustomerCreate):
    return customer_service.create(customer)
