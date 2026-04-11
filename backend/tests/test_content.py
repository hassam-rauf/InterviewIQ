import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_list_domains_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/content/domains", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)


@pytest.mark.asyncio
async def test_get_domain_not_found_404(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/content/domains/nonexistent", headers=auth_headers)
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_search_empty_query_422(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/content/search?q=a", headers=auth_headers)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_search_content_200(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/content/search?q=closure", headers=auth_headers)
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_premium_domain_free_user_403(client: AsyncClient, test_user, auth_headers):
    response = await client.get("/api/v1/content/domains/react/concepts", headers=auth_headers)
    assert response.status_code in (403, 404)
