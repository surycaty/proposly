
from fastapi import APIRouter, HTTPException, Response, status

from app.schemas.customer import (
    CustomerCreate,
    CustomerResponse,
    CustomerUpdate,
)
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


@router.get(
    "/{customer_id}",
    response_model=CustomerResponse,
)
def get_customer(customer_id: str):
    customer = customer_service.get_by_id(customer_id)

    if customer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado.",
        )

    return customer


@router.post(
    "",
    response_model=CustomerResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_customer(customer: CustomerCreate):
    return customer_service.create(customer)


@router.put(
    "/{customer_id}",
    response_model=CustomerResponse,
)
def update_customer(customer_id: str, customer: CustomerUpdate):
    updated_customer = customer_service.update(customer_id, customer)

    if updated_customer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado.",
        )

    return updated_customer


@router.delete(
    "/{customer_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_customer(customer_id: str):
    deleted = customer_service.delete(customer_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado.",
        )

    return Response(status_code=status.HTTP_204_NO_CONTENT)
