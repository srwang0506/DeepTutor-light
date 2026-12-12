"""Local HTTP integration tests establish the same capability as the launcher."""

import secrets

import pytest


@pytest.fixture
def local_workbench_client(monkeypatch):
    from fastapi.testclient import TestClient

    from deeptutor.api.local_access import LocalAccessMiddleware
    from deeptutor.api.main import app

    token = secrets.token_urlsafe(32)
    middleware = next(m for m in app.user_middleware if m.cls is LocalAccessMiddleware)
    monkeypatch.setitem(middleware.kwargs, "capability", token)
    monkeypatch.setattr(app, "middleware_stack", None)
    client = TestClient(
        app,
        base_url="http://127.0.0.1",
        headers={"X-DeepTutor-Local-Capability": token},
        raise_server_exceptions=False,
    )
    try:
        yield client
    finally:
        client.close()
